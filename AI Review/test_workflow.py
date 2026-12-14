"""Offline integration test. Uses installed Chrome, Playwright and Pillow with temporary data."""
import json
import shutil
import subprocess
import sys
import tempfile
import zipfile
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

base = Path(__file__).resolve().parent
setup = """
const products = {};
for(let i=0;i<104;i++) {
    const asin = 'B'+String(i).padStart(9,'0');
    products[asin] = {asin, title:'Test', keywords:['test'], url:'https://www.amazon.com/dp/'+asin,
      previewImage: i===2 ? 'https://m.media-amazon.com/bad.jpg' : undefined,
      image:i<100 ? 'https://m.media-amazon.com/'+i+'.jpg' : null, isAdvertising:i===101,
      details:{rank:i===102?null:12,publishedDateInt:i===103?100:Date.now()}};
}
const run = {id:'sample',started:Date.now(),market:'www.amazon.com',filters:[],from:1,to:1,
    keywords:['test'],index:1,empty:[],page:1,done:true,products};
const state = {'forger.dashboard.run.sample':run,'forger.dashboard.review.sample':{favorites:['B000000000']}};
const listeners=[];
chrome.storage = {local:{get:async k=>structuredClone(k?{[k]:state[k]}:state),
   getBytesInUse:async()=>100,set:async obj=>{Object.assign(state,obj);
     for(const f of listeners)f(Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,{newValue:v}])),'local')}},
   onChanged:{addListener:f=>listeners.push(f)}};
chrome.runtime = {onMessage:{addListener:()=>{}}};
window.showSaveFilePicker=undefined;
"""

def serve(route):
    name = route.request.url.split("/")[-1]
    if name == "bad.jpg":
        return route.fulfill(status=404)
    i = int(name.split(".")[0])
    im = Image.new("RGB", (360, 360), "navy")
    draw = ImageDraw.Draw(im)
    draw.multiline_text((25, 80), "I CAN'T\nI HAVE\nPICKLEBALL" if i < 2 else "DOG MOM",
                        fill="white", font=ImageFont.truetype("arial.ttf", 44))
    data = BytesIO()
    im.save(data, "JPEG")
    route.fulfill(content_type="image/jpeg", body=data.getvalue(), headers={"Access-Control-Allow-Origin":"*"})

with tempfile.TemporaryDirectory() as directory, sync_playwright() as browser:
    root = Path(directory)
    (root/"Incoming").mkdir()
    shutil.copy(base/"review.py",root)
    chrome = browser.chromium.launch(channel="chrome", headless=True)
    page = chrome.new_page()
    page.set_default_timeout(6000)
    errors = []
    page.on("pageerror", lambda e: (errors.append(e), print(e)))
    page.add_init_script(setup)
    page.route("https://m.media-amazon.com/**",serve)
    page.goto((base.parent/"7.0.0_0"/"dashboard.html").as_uri())
    page.check("#hide-sponsored")
    page.check("#hide-unranked")
    page.fill("#result-date","2020-01-01")
    page.click('a[href="#new"]')
    page.fill("#keywords", "draft keywords")
    assert not page.is_visible("#results")
    page.click('a[href="#settings"]')
    page.wait_for_selector("#open-database")
    page.go_back()
    page.wait_for_selector("#keywords")
    assert page.input_value("#keywords") == "draft keywords"
    page.click('a[href="#saved-runs"]')
    page.click("#saved .entry button:first-child")
    page.wait_for_selector("#codex-export")
    assert page.is_checked("#hide-sponsored") and not page.is_visible("#start")
    with page.expect_download() as dl:
        page.click("#codex-export")
    source = root/"Incoming"/"sample.zip"
    dl.value.save_as(source)
    with zipfile.ZipFile(source) as z:
        assert not z.testzip()
        items = json.loads(z.read("listings.json"))["listings"]
        assert len(items)==101 and len(z.namelist())==101 and items[-1]["path"] is None
    def review(*args):
        return subprocess.check_output([sys.executable, str(root/"review.py"), *args],text=True)
    assert review()==review()
    assert "zoom.png" in review("--zoom","1")
    for i in range(0,100,12):
        output = review("--record",str(i+1),("LL"+"X"*98)[i:i+12])
    result = next((root/"Results").glob("*.json"))
    data = json.loads(result.read_text())
    assert data["total"]==101
    for invalid in [dict(data,runId="other"),dict(data,total=99),dict(data,results=[data["results"][0]]*101)]:
        page.set_input_files("#codex-file",{"name":"bad.json","mimeType":"application/json","buffer":json.dumps(invalid).encode()})
        page.wait_for_function("document.querySelector('#codex-status').textContent.includes('Import failed')")
    page.set_input_files("#codex-file",result)
    page.wait_for_function("document.querySelector('#codex-filter').value==='long'")
    for status, count in [("long",2),("manual",1),("excluded",98),("",100)]:
        page.select_option("#codex-filter",status)
        assert page.locator("#results tbody tr").count()==count, page.inner_text("#count")
    assert page.evaluate("async()=> (await chrome.storage.local.get(null))['forger.dashboard.review.sample'].favorites.length") == 1
    page.select_option("#codex-filter","long")
    page.evaluate("""() => {
        window.showSaveFilePicker = async () => ({createWritable: async () => {
            const chunks = [];
            return {write: b => chunks.push(b), close: async () => {
                window.testZip = Array.from(new Uint8Array(await new Blob(chunks).arrayBuffer()));
            }};
        }});
    }""")
    page.click("#codex-export")
    page.wait_for_function("!!window.testZip")
    with zipfile.ZipFile(BytesIO(bytes(page.evaluate("window.testZip")))) as z:
        assert not z.testzip() and len(z.namelist()) == 3
    assert not errors, errors
    print(output, "Round trip passed")
    chrome.close()
