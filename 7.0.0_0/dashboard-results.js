(() => {
    const $ = id => document.getElementById(id);
    const number = new Intl.NumberFormat();
    const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
    const pageSize = 100;
    const form = $("result-filters");
    const status = $("result-filter-status");
    const filterFields = [
        "find-product", "result-keyword", "result-sort", "exclude-words",
        "result-date", "min-bought", "hide-unranked", "hide-sponsored", "favorites-only",
    ].map($);
    const preview = $("image-preview");
    const previewImage = $("preview-image");
    const sort = $("result-sort");
    const keyword = $("result-keyword");
    const { exclusionTerms, isExcluded } = globalThis.productorKeywordSkips;

    let active;
    let skipped = new Set();
    let page = 0;
    let filtered = [];
    let fallbackImage;
    let removed = new Set();
    let favorites = new Set();
    let previewAsin;
    let pendingUndo;
    let histories;
    let historyAsin;
    const historyDialog = $("bsr-history");
    const updating = new Set();

    function rankOf(product) {
        return histories?.[product.asin]?.at(-1)?.rank ?? product.details?.rank;
    }

    function renderHistory(product) {
        $("bsr-product").textContent = product.title + " · " + product.asin;
        const entries = histories?.[product.asin] || [{ rank: rankOf(product) }];
        $("bsr-records").replaceChildren(...entries.slice().reverse().map(entry => {
            const row = document.createElement("tr");
            row.append(text("td", entry.checkedAt ? new Date(entry.checkedAt).toLocaleString() : "Original rank"),
                text("td", number.format(entry.rank)));
            return row;
        }));
    }

    function setChecking(button, checking) {
        button.disabled = checking;
        button.textContent = checking ? "Checking…" : "Update BSR";
    }

    function syncChecking(key) {
        for (const button of document.querySelectorAll(".bsr-actions button[data-key]")) {
            if (button.dataset.key === key) setChecking(button, updating.has(key));
        }
    }

    function bsrActions(container, product) {
        const id = active.id;
        const key = id + ":" + product.asin;
        const update = document.createElement("button");
        update.type = "button";
        update.dataset.key = key;
        setChecking(update, updating.has(key));
        update.onclick = async () => {
            if (updating.has(key)) return;
            updating.add(key);
            syncChecking(key);
            try {
                await globalThis.productorDashboardResults.onUpdateBsr(id, product);
            } catch (error) {
                window.alert("Could not update BSR for " + product.asin + ". " + error.message);
            } finally {
                updating.delete(key);
                syncChecking(key);
            }
        };
        const count = histories?.[product.asin]?.length;
        const history = text("button", count ? "History (" + count + ")" : "History");
        history.type = "button";
        history.disabled = !(rankOf(product) > 0);
        history.onclick = () => {
            historyAsin = product.asin;
            renderHistory(product);
            historyDialog.showModal();
        };
        container.replaceChildren(update, history);
    }

    async function changeReview(asin, button, list, selected) {
        if (!active || !asin || button.disabled) return;
        button.disabled = true;
        try {
            await globalThis.productorDashboardResults.onReview(active.id, asin, list, selected);
        } catch (error) {
            if (pendingUndo === asin && list === "removed" && !selected) pendingUndo = undefined;
            window.alert("Could not update the product list. " + error.message);
        } finally {
            button.disabled = button === $("undo-preview") && !removed.size;
        }
    }

    function undoRemoval(event) {
        if (!removed.size || pendingUndo) return;
        pendingUndo = [...removed].at(-1);
        changeReview(pendingUndo, event.currentTarget, "removed", false);
    }
    $("undo-remove").onclick = undoRemoval;
    $("undo-preview").onclick = undoRemoval;
    $("remove-preview").onclick = event => changeReview(previewAsin, event.currentTarget, "removed", true);
    $("favorite-preview").onclick = event => changeReview(previewAsin, event.currentTarget, "favorites", !favorites.has(previewAsin));
    function movePreview(step) {
        const index = filtered.findIndex(product => product.asin === previewAsin);
        if (index >= 0 && filtered[index + step]) showPreview(index + step);
    }
    $("back-preview").onclick = () => movePreview(-1);
    $("next-preview").onclick = () => movePreview(1);
    document.addEventListener("keydown", event => {
        if (historyDialog.open) return;
        if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "z") {
            if (!removed.size || event.target.isContentEditable ||
                event.target.closest?.("input, textarea, select") || (!preview.open && document.querySelector("dialog[open]"))) return;
            event.preventDefault();
            if (!event.repeat) $(preview.open ? "undo-preview" : "undo-remove").click();
            return;
        }
        if (!preview.open || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft") movePreview(-1);
        else if (event.key === "ArrowRight") movePreview(1);
        else if ((event.key === "Delete" || event.key.toLowerCase() === "r") && !event.repeat) $("remove-preview").click();
        else if (event.key.toLowerCase() === "f" && !event.repeat) $("favorite-preview").click();
        else return;
        event.preventDefault();
    });

    function text(tag, value) {
        const element = document.createElement(tag);
        element.textContent = value;
        return element;
    }

    function sortedRows(rows) {
        const query = $("find-product").value.normalize("NFKC").trim().toLowerCase();
        const excludes = exclusionTerms($("exclude-words").value);
        const cutoff = Date.parse($("result-date").value + "T00:00:00") || 0;
        const minimum = $("min-bought").valueAsNumber;
        const ranked = $("hide-unranked").checked || sort.value === "rocket";
        const hideSponsored = $("hide-sponsored").checked;
        const matched = keyword.value;
        const favoritesOnly = $("favorites-only").checked;
        const matches = rows.filter(product => {
            if (favoritesOnly && !favorites.has(product.asin)) return false;
            if (active?.price && Number.isSafeInteger(product.priceCents)) {
                const { min, max } = active.price;
                if ((min != null && product.priceCents < min) || (max != null && product.priceCents > max)) return false;
            }
            if (ranked && !(rankOf(product) > 0)) return false;
            if (hideSponsored && product.isAdvertising === true) return false;
            if (matched && !product.keywords.includes(matched)) return false;
            if (Number.isFinite(minimum) && (product.purchases?.count == null || product.purchases.count < minimum)) return false;
            if (globalThis.productorListingBefore(product.details, cutoff)) return false;
            if (query && !product.title.normalize("NFKC").toLowerCase().includes(query) &&
                !product.brand?.normalize("NFKC").toLowerCase().includes(query) &&
                !product.asin.toLowerCase().includes(query)) return false;
            return !isExcluded(product, excludes);
        });
        const sortValue = {
            rank: product => rankOf(product) || null,
            rocket: product => product.details?.publishedDateInt || null,
            date: product => product.details?.publishedDateInt || null,
            bought: product => product.purchases?.count ?? null,
        }[sort.value];
        if (sortValue) matches.sort((left, right) => {
            const a = sortValue(left);
            const b = sortValue(right);
            if (a === b) return 0;
            if (a == null) return 1;
            if (b == null) return -1;
            return sort.value === "rank" ? a - b : b - a;
        });
        return matches;
    }

    function updatePreview(index) {
        const { details, url, asin } = filtered[index];
        $("preview-product").href = url || "https://www.amazon.com/dp/" + encodeURIComponent(asin);
        const missing = details ? "—" : "Pending";
        const rank = rankOf(filtered[index]);
        $("preview-bsr").textContent = rank > 0 ? number.format(rank) : missing;
        bsrActions($("preview-bsr-actions"), filtered[index]);
        $("preview-date").textContent = details?.publishedDate || missing;
        $("back-preview").disabled = index === 0;
        $("next-preview").disabled = index === filtered.length - 1;
        const favorite = favorites.has(previewAsin);
        $("favorite-preview").textContent = favorite ? "★ Favorite" : "☆ Favorite";
        $("favorite-preview").setAttribute("aria-pressed", String(favorite));
    }

    function showPreview(index) {
        const product = filtered[index];
        if (!product) return preview.close();
        if (page !== Math.floor(index / pageSize)) {
            page = Math.floor(index / pageSize);
            showPage();
        }
        previewAsin = product.asin;
        updatePreview(index);
        fallbackImage = globalThis.productorSearchPage.amazonImageUrl(product.image || product.previewImage);
        const source = globalThis.productorSearchPage.amazonImageUrl(product.previewImage) || fallbackImage;
        $("preview-title").textContent = globalThis.productorSearchPage.productLabel(product);
        $("preview-error").hidden = Boolean(source);
        previewImage.hidden = !source;
        previewImage.alt = product.title;
        if (source) previewImage.src = source;
        else previewImage.removeAttribute("src");
        if (!preview.open) preview.showModal();
    }

    previewImage.addEventListener("error", () => {
        if (!preview.open) return;
        if (fallbackImage && previewImage.getAttribute("src") !== fallbackImage) previewImage.src = fallbackImage;
        else {
            previewImage.hidden = true;
            $("preview-error").hidden = false;
        }
    });
    preview.addEventListener("click", event => {
        if (!event.target.closest("button, a")) preview.close();
    });
    preview.addEventListener("close", () => previewImage.removeAttribute("src"));

    function missingThumbnail() {
        const placeholder = text("span", "No image");
        placeholder.className = "product-thumb thumb-missing";
        return placeholder;
    }

    function productCell(product) {
        const cell = document.createElement("td");
        const content = document.createElement("div");
        content.className = "product-cell";
        const thumbnail = globalThis.productorSearchPage.amazonImageUrl(product.image || product.previewImage);
        if (thumbnail) {
            const trigger = document.createElement("button");
            trigger.type = "button";
            trigger.className = "product-thumb";
            trigger.setAttribute("aria-label", "Preview image for " + product.title);
            const image = document.createElement("img");
            image.alt = "";
            image.loading = "lazy";
            image.decoding = "async";
            image.addEventListener("error", () => trigger.replaceWith(missingThumbnail()), { once: true });
            image.src = thumbnail;
            trigger.append(image);
            trigger.addEventListener("click", () => showPreview(filtered.indexOf(product)));
            content.append(trigger);
        } else {
            content.append(missingThumbnail());
        }
        const label = document.createElement("div");
        const link = text("a", product.title);
        link.href = product.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const asin = text("span", product.asin + (product.isAdvertising === true ? " · Sponsored" : ""));
        asin.className = "product-meta";
        const brand = text("span", product.brand || (product.details?.brandChecked ? "Brand unavailable" : "Brand not collected"));
        brand.className = "product-meta";
        label.append(link, brand, asin);
        content.append(label);
        cell.append(content);
        return cell;
    }

    function showPage() {
        const pages = Math.ceil(filtered.length / pageSize);
        page = Math.max(0, Math.min(page, pages - 1));
        const rows = document.createDocumentFragment();
        for (const product of filtered.slice(page * pageSize, (page + 1) * pageSize)) {
            const row = document.createElement("tr");
            const rank = rankOf(product);
            const price = Number.isSafeInteger(product.priceCents) ? currency.format(product.priceCents / 100) : "—";
            const bsr = detailCell(rank > 0 ? number.format(rank) : "", product.details);
            const controls = document.createElement("div");
            controls.className = "bsr-actions";
            bsrActions(controls, product);
            bsr.append(controls);
            const date = detailCell(product.details?.publishedDate, product.details);
            const purchases = text("td", product.purchases?.display || "—");
            if (product.purchases?.label) purchases.title = product.purchases.label;
            row.append(productCell(product), text("td", price), bsr, date, purchases, text("td", product.keywords.join(", ")));
            const actions = document.createElement("td");
            const buttons = document.createElement("div");
            buttons.className = "review-buttons";
            const favorite = text("button", favorites.has(product.asin) ? "★" : "☆");
            favorite.type = "button";
            favorite.className = "favorite-product";
            favorite.setAttribute("aria-label", "Favorite " + product.title);
            favorite.setAttribute("aria-pressed", String(favorites.has(product.asin)));
            favorite.onclick = () => changeReview(product.asin, favorite, "favorites", !favorites.has(product.asin));
            const remove = text("button", "Remove");
            remove.type = "button";
            remove.className = "remove-product";
            remove.setAttribute("aria-label", "Remove " + product.title + " from this run");
            remove.onclick = () => changeReview(product.asin, remove, "removed", true);
            buttons.append(favorite, remove);
            actions.append(buttons);
            row.append(actions);
            rows.append(row);
        }
        $("products").replaceChildren(rows);
        $("result-pages").hidden = pages <= 1;
        $("result-prev").disabled = page === 0;
        $("result-next").disabled = page >= pages - 1;
        $("result-page").textContent = "Page " + (page + 1) + " of " + pages;
    }

    function detailCell(value, details) {
        const cell = text("td", value || (details ? "—" : "…"));
        if (!details) cell.setAttribute("aria-label", "Pending listing details");
        return cell;
    }

    function refresh() {
        const previewIndex = preview.open ? filtered.findIndex(product => product.asin === previewAsin) : -1;
        const rows = active ? Object.values(active.products).filter(product =>
            !skipped.has(product.asin) && !removed.has(product.asin)) : [];
        filtered = sortedRows(rows);
        const count = number.format(rows.length);
        $("count").textContent = !active ? "" : filtered.length === rows.length ? count :
            number.format(filtered.length) + " of " + count;
        form.hidden = !rows.length;
        $("results-actions").hidden = !rows.length && !removed.size;
        $("undo-remove").hidden = !removed.size;
        $("undo-preview").disabled = !removed.size;
        $("export-results").disabled = !filtered.length;
        $("empty").hidden = Boolean(filtered.length);
        $("empty").textContent = rows.length ? "No products match the result filters." :
            removed.size ? "No products left to review." :
            skipped.size ? "All collected listings were skipped by keyword." : active ?
            "No products collected yet." : "Start a run or select a saved run to see products.";
        $("results").hidden = !filtered.length;
        // Wait for the saved review to reach this tab before locating the restored row.
        let restoredIndex = -1;
        if (pendingUndo && !removed.has(pendingUndo)) {
            restoredIndex = filtered.findIndex(product => product.asin === pendingUndo);
            pendingUndo = undefined;
            if (restoredIndex >= 0) page = Math.floor(restoredIndex / pageSize);
        }
        showPage();
        if (preview.open && restoredIndex >= 0) showPreview(restoredIndex);
        else if (previewIndex >= 0) {
            const current = filtered.findIndex(product => product.asin === previewAsin);
            if (current < 0) showPreview(previewIndex);
            else updatePreview(current);
        }
    }

    function readFilters() {
        return Object.fromEntries(filterFields.map(field => [
            field.id, field.type === "checkbox" ? field.checked : field.value,
        ]));
    }

    function render(run, skippedAsins, savedFilters, review) {
        histories = review?.bsrHistory;
        if (historyDialog.open) {
            if (active?.id === run?.id && run?.products[historyAsin]) renderHistory(run.products[historyAsin]);
            else historyDialog.close();
        }
        removed = review?.removed ?? new Set();
        favorites = review?.favorites ?? new Set();
        skipped = skippedAsins;
        if (active?.id !== run?.id) {
            pendingUndo = undefined;
            if (preview.open) preview.close();
            page = 0;
            keyword.replaceChildren(new Option("All keywords", ""));
            for (const term of run?.keywords || []) keyword.add(new Option(term, term));
            form.reset();
            for (const field of filterFields) {
                const value = savedFilters?.[field.id];
                if (field.type === "checkbox") field.checked = value === true;
                else if (typeof value === "string") field.value = value;
            }
        }
        active = run;
        refresh();
    }

    function csvCell(value) {
        const str = String(value ?? "");
        const safe = typeof value === "string" && /^(?:[\t\r\n]|\s*[=+\-@])/.test(str) ? "'" + str : str;
        return '"' + safe.replaceAll('"', '""') + '"';
    }

    $("export-results").onclick = () => {
        const lines = [["Title", "Brand", "ASIN", "Amazon URL", "Price (USD)", "BSR", "Date added", "Bought in past month", "Matched keywords"]];
        for (const product of filtered) {
            const price = Number.isSafeInteger(product.priceCents) ? (product.priceCents / 100).toFixed(2) : "";
            lines.push([product.title, product.brand, product.asin, product.url, price, rankOf(product) || "",
                product.details?.publishedDate, product.purchases?.display, product.keywords.join(", ")]);
        }
        const csv = lines.map(row => row.map(csvCell).join(",")).join("\r\n");
        const address = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
        const download = document.createElement("a");
        download.href = address;
        download.download = "forger-keyword-results-" + new Date(active.started).toISOString().slice(0, 10) + ".csv";
        download.click();
        setTimeout(() => URL.revokeObjectURL(address), 1000);
    };
    function resetPage() {
        status.textContent = "";
        page = 0;
        refresh();
    }
    form.addEventListener("input", resetPage);
    form.addEventListener("reset", () => queueMicrotask(resetPage));
    $("result-prev").onclick = () => { page--; showPage(); };
    $("result-next").onclick = () => { page++; showPage(); };

    globalThis.productorDashboardResults = { render, readFilters };
})();
