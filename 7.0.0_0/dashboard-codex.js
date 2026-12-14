(() => {
    const encode = text => new TextEncoder().encode(text);
    const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
        for (let i = 0; i < 8; i++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
        return n;
    });

    // Store already compressed images directly. Only directory records need to stay in memory.
    function archive(write) {
        const directory = [];
        let offset = 0;
        function header(...values) {
            const bytes = [];
            for (const value of values) bytes.push(value & 255, (value >>> 8) & 255);
            return new Uint8Array(bytes);
        }
        async function append(data) {
            offset += data.length;
            if (offset >= 0xffffffff) throw Error("ZIP exceeds 4 GB. Export fewer shirts at a time.");
            await write(data);
        }
        return {
            async add(name, bytes) {
                const path = encode(name);
                let crc = -1;
                for (const byte of bytes) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
                crc ^= -1;
                const size = bytes.length;
                const fields = [20, 0, 0, 0, 33, crc, crc >>> 16, size, size >>> 16,
                    size, size >>> 16, path.length, 0];
                directory.push(header(0x4b50, 0x0201, 20, ...fields, 0, 0, 0, 0, 0, offset, offset >>> 16), path);
                await append(header(0x4b50, 0x0403, ...fields));
                await append(path);
                await append(bytes);
            },
            async finish() {
                const start = offset;
                const count = directory.length / 2;
                const bytes = new Uint8Array(await new Blob(directory).arrayBuffer());
                await append(bytes);
                await append(header(0x4b50, 0x0605, 0, 0, count, count, bytes.length, bytes.length >>> 16,
                    start, start >>> 16, 0));
            },
        };
    }

    async function imageFor(urls, signal) {
        for (let attempt = 0; attempt < 2; attempt++) {
            for (const url of urls) {
                signal.throwIfAborted();
                try {
                    const response = await fetch(url, { credentials: "omit", redirect: "error",
                        signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]) });
                    if (!response.ok) continue;
                    const blob = await response.blob();
                    const ext = new Map([["image/jpeg", "jpg"], ["image/png", "png"],
                        ["image/webp", "webp"], ["image/gif", "gif"]]).get(blob.type);
                    if (!ext || blob.size > 16000000) continue;
                    const bitmap = await createImageBitmap(blob);
                    bitmap.close();
                    return { ext, bytes: new Uint8Array(await blob.arrayBuffer()) };
                } catch {
                    signal.throwIfAborted();
                }
            }
            if (!attempt && urls.length) await new Promise(resolve => setTimeout(resolve, 500));
        }
    }

    async function exportZip(runId, products, rankOf, signal, report) {
        if (!products.length || products.length > 65533) throw Error("Select 1 to 65,533 listings.");
        const exportId = crypto.randomUUID();
        const filename = "Forger-Review-" + new Date().toISOString().replace(/[:.]/g, "-") + ".zip";
        const listings = products.map(p => {
            if (!/^[A-Z0-9]{10}$/.test(p.asin)) throw Error("Invalid ASIN in results.");
            const urls = [p.previewImage, p.image].map(globalThis.productorSearchPage.amazonImageUrl).filter(Boolean);
            return { asin: p.asin, url: p.url, bsr: rankOf(p) ?? null, date: p.details?.publishedDate ?? null,
                urls: [...new Set(urls)] };
        });
        const handle = await window.showSaveFilePicker?.({ suggestedName: filename, id: "forger-review",
            types: [{ description: "Forger review", accept: { "application/zip": [".zip"] } }] });
        const stream = await handle?.createWritable();
        const parts = [];
        const zip = archive(data => stream ? stream.write(data) : parts.push(data));
        let failed = 0;
        try {
            // Limit concurrent requests and buffer at most six images before writing.
            for (let i = 0; i < listings.length; i += 6) {
                const batch = listings.slice(i, i + 6);
                const images = await Promise.all(batch.map(item => imageFor(item.urls, signal)));
                for (const [j, item] of batch.entries()) {
                    signal.throwIfAborted();
                    const image = images[j];
                    delete item.urls;
                    if (image) {
                        item.path = "images/" + item.asin + "." + image.ext;
                        await zip.add(item.path, image.bytes);
                    } else {
                        item.path = null;
                        failed++;
                    }
                    report(i + j + 1, failed);
                }
            }
            await zip.add("listings.json", encode(JSON.stringify({ version: 1, runId, exportId, listings })));
            await zip.finish();
            signal.throwIfAborted();
            if (stream) await stream.close();
            else {
                const link = document.createElement("a");
                link.href = URL.createObjectURL(new Blob(parts, { type: "application/zip" }));
                link.download = filename;
                link.click();
                setTimeout(() => URL.revokeObjectURL(link.href), 60000);
            }
            return stream ? "ZIP saved." : "Download started. Move the ZIP to AI Review\\Incoming.";
        } catch (error) {
            if (stream) await stream.abort().catch(() => {});
            throw error;
        }
    }

    function validate(data, run) {
        if (data?.version !== 1 || data.runId !== run.id || !data.exportId)
            throw Error("Choose a Forger results file for the open run.");
        if (!Array.isArray(data.results) || !data.results.length || data.results.length !== data.total)
            throw Error("Incomplete results file.");
        const decisions = {};
        for (const row of data.results) {
            if (!row || !/^[A-Z0-9]{10}$/.test(row.asin) || !Object.hasOwn(run.products, row.asin) ||
                Object.hasOwn(decisions, row.asin) || !["long", "manual", "excluded"].includes(row.status))
                throw Error("Unknown or duplicate ASIN, or invalid review decision.");
            decisions[row.asin] = row.status;
        }
        return decisions;
    }
    globalThis.forgerCodex = { exportZip, validate };
})();
