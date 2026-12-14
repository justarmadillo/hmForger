"""Prepare local images and record human/Codex visual decisions. No classifier or network calls."""
import argparse
import json
import re
import zipfile
from collections import Counter
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, UnidentifiedImageError

ROOT = Path(__file__).resolve().parent
STATUS = {"L": "long", "M": "manual", "X": "excluded"}
BATCH = 12


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def save(path, data):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, indent=2), encoding="utf-8")
    tmp.replace(path)


def load_image(archive, item):
    path = item["path"]
    if not path:
        return
    try:
        info = archive.getinfo(path)
        if info.file_size > 16_000_000:
            return
        with Image.open(BytesIO(archive.read(info))) as im:
            if im.width * im.height > 25_000_000:
                return
            return ImageOps.exif_transpose(im).convert("RGB")
    except (KeyError, OSError, ValueError, UnidentifiedImageError, Image.DecompressionBombError, zipfile.BadZipFile):
        return


def review(archive, args):
    require(archive.getinfo("listings.json").file_size < 64_000_000, "Manifest too large.")
    manifest = json.loads(archive.read("listings.json"))
    uid = manifest["exportId"]
    require(manifest["version"] == 1 and re.fullmatch(r"[a-f0-9-]{36}", uid), "Unknown export.")
    rows = manifest["listings"]
    ids = [r["asin"] for r in rows]
    require(ids and len(ids) == len(set(ids)), "Empty export or duplicate ASIN.")
    for row in rows:
        asin = row["asin"]
        require(re.fullmatch("[A-Z0-9]{10}", asin), "Invalid ASIN.")
        require(row["path"] is None or re.fullmatch(
            rf"images/{asin}\.(jpg|png|webp|gif)", row["path"]), "Image path mismatch.")
    work = ROOT / "Work" / uid
    work.mkdir(parents=True, exist_ok=True)
    state = work / "progress.json"
    data = json.loads(state.read_text()) if state.exists() else {}
    decisions = data.get("decisions", {})
    require(set(decisions).issubset(ids) and set(decisions.values()).issubset(STATUS.values()),
            "Invalid progress file.")
    if args.zoom:
        require(1 <= args.zoom <= len(rows), "Invalid image number.")
        image = load_image(archive, rows[args.zoom - 1])
        require(image, "Image unavailable. Mark M.")
        image.save(work / "zoom.png")
        print(work / "zoom.png")
        return
    if args.record:
        first, codes = args.record
        batch = data.get("batch", [])
        require(batch and str(batch[0]) == first and len(codes) == len(batch)
                and set(codes) <= STATUS.keys(), "Check the first image number and one L/M/X per tile.")
        for number, code in zip(batch, codes):
            asin = ids[number - 1]
            require(asin not in decisions, "Batch already recorded.")
            decisions[asin] = STATUS[code]

    batch = []
    sheet = Image.new("RGB", (3 * 480, 4 * 512), "#e1e5ea")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype("arial.ttf", 21)
    for number, item in enumerate(rows, 1):
        if item["asin"] in decisions:
            continue
        image = load_image(archive, item)
        if image is None:
            decisions[item["asin"]] = "manual"
            continue
        x, y = len(batch) % 3 * 480, len(batch) // 3 * 512
        tile = ImageOps.contain(image, (476, 476))
        sheet.paste(tile, (x + (480 - tile.width) // 2, y + 34 + (476 - tile.height) // 2))
        draw.text((x + 10, y + 4), f"{number}   {item['asin']}", fill="#102544", font=font)
        batch.append(number)
        if len(batch) == BATCH:
            break
    save(state, {"batch": batch, "decisions": decisions})
    print(f"{len(decisions)}/{len(rows)} reviewed or routed", dict(Counter(decisions.values())))
    if batch:
        path = work / "batch.png"
        sheet.crop((0, 0, sheet.width, ((len(batch) + 2) // 3) * 512)).save(path)
        print(path, "Tiles in reading order", batch)
    else:
        require(len(decisions) == len(rows), "Incomplete review.")
        path = ROOT / "Results" / f"Reviewed-{uid}.json"
        path.parent.mkdir(exist_ok=True)
        save(path, {"version": 1, "runId": manifest["runId"], "exportId": uid, "total": len(rows),
                    "results": [{"asin": asin, "status": decisions[asin]} for asin in ids]})
        print("Ready to import", path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--zip", type=Path)
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--record", nargs=2, metavar=("FIRST", "CODES"))
    action.add_argument("--zoom", type=int)
    args = parser.parse_args()
    source = args.zip or max((ROOT / "Incoming").glob("*.zip"), key=lambda p: p.stat().st_mtime_ns, default=None)
    require(source and source.is_file(), "Save a Forger review ZIP in AI Review\\Incoming first.")
    print(source.resolve())
    try:
        with zipfile.ZipFile(source) as archive:
            review(archive, args)
    except (zipfile.BadZipFile, KeyError, json.JSONDecodeError) as error:
        raise SystemExit(f"Invalid or unfinished Forger ZIP. Check the export. {error}")
