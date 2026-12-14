(() => {
    const key = "forger.research.skip-keywords";
    const command = "updateResearchSkipKeywords";
    const words = value => value.normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}\p{M}]+/gu) || [];
    const phrase = value => words(value).join(" ");
    const parse = text => [...new Map(text.split(/[,\r\n]+/).map(term => term.trim())
        .map(term => [phrase(term), term]).filter(([normalized]) => normalized)).values()];

    if (typeof document === "undefined") {
        let writes = Promise.resolve();
        chrome.runtime.onMessage.addListener((message, sender, reply) => {
            if (message?.cmd !== command || sender.id !== chrome.runtime.id) return false;
            if (typeof message.before !== "string" || typeof message.after !== "string") return false;
            const save = writes.then(async () => {
                const before = new Map(parse(message.before).map(term => [phrase(term), term]));
                const after = new Map(parse(message.after).map(term => [phrase(term), term]));
                const { [key]: existing = [] } = await chrome.storage.local.get(key);
                const updated = new Map(existing.map(term => [phrase(term), term]));
                for (const term of before.keys()) if (!after.has(term)) updated.delete(term);
                for (const [term, display] of after) if (!before.has(term)) updated.set(term, display);
                const terms = [...updated.values()];
                await chrome.storage.local.set({ [key]: terms });
                return terms;
            });
            writes = save.catch(() => {});
            save.then(terms => reply({ terms }), () => reply({ error: "Could not save the keyword list." }));
            return true;
        });
        return;
    }

    const irregular = new Map(Object.entries({
        child: "children", person: "people", man: "men", woman: "women", mouse: "mice", goose: "geese",
        foot: "feet", tooth: "teeth", ox: "oxen", leaf: "leaves", elf: "elves", wolf: "wolves",
        life: "lives", knife: "knives", wife: "wives", half: "halves", shelf: "shelves",
        hero: "heroes", potato: "potatoes", tomato: "tomatoes", quiz: "quizzes",
    }));
    const invariant = new Set(["news", "series", "species", "sheep", "deer"]);
    function plural(word) {
        if (!/^[a-z]+$/.test(word) || invariant.has(word)) return word;
        if (irregular.has(word)) return irregular.get(word);
        if (/[^aeiou]y$/.test(word)) return word.slice(0, -1) + "ies";
        return word + (/(?:s|x|z|ch|sh)$/.test(word) ? "es" : "s");
    }

    let terms = [];
    let byFirstWord = new Map();
    let singles = [];
    let revision = 0;
    let loaded = false;
    let loading;
    const listings = new WeakMap();
    const subscribers = new Set();
    const noMatches = Object.freeze([]);

    function publish(next) {
        if (loaded && JSON.stringify(next) === JSON.stringify(terms)) return;
        terms = next;
        byFirstWord = new Map();
        singles = [];
        for (const term of terms) {
            const tokens = words(term);
            if (tokens.length === 1) singles.push({ term, tokens });
            else if (tokens.length) {
                if (!byFirstWord.has(tokens[0])) byFirstWord.set(tokens[0], []);
                byFirstWord.get(tokens[0]).push({ term, tokens });
            }
        }
        loaded = true;
        revision++;
        for (const listener of subscribers) listener();
    }

    chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && changes[key]) publish(changes[key].newValue || []);
    });

    function ready() {
        if (loaded) return Promise.resolve();
        loading ??= chrome.storage.local.get(key).then(result => {
            if (!loaded) publish(result[key] || []);
        }).finally(() => { loading = undefined; });
        return loading;
    }

    function listingText(record) {
        let cached = listings.get(record);
        if (!cached || cached.title !== record.title || cached.brand !== record.brand) {
            const title = record.title === record.asin ? "" : record.title;
            cached = { title: record.title, brand: record.brand, fields: [title, record.brand].filter(Boolean).map(words) };
            listings.set(record, cached);
        }
        return cached;
    }

    function exclusionTerms(text) {
        return [...new Set(text.split(",").map(phrase).filter(Boolean))].map(term => ` ${term} `);
    }

    function repeatedWords(records) {
        const counts = new Map();
        for (const record of records) {
            const cached = listingText(record);
            // A word in both title and brand still excludes only one listing.
            cached.uniqueWords ??= [...new Set(cached.fields.flat())];
            for (const word of cached.uniqueWords) counts.set(word, (counts.get(word) || 0) + 1);
        }
        return [...counts].filter(([, count]) => count > 1)
            .sort(([a, left], [b, right]) => right - left || a.localeCompare(b));
    }

    function isExcluded(record, exclusions) {
        if (!exclusions.length) return false;
        const cached = listingText(record);
        // Keep phrases within one field, even when the title ends where a brand starts.
        cached.phrases ??= cached.fields.map(tokens => ` ${tokens.join(" ")} `);
        return cached.phrases.some(field => exclusions.some(term => field.includes(term)));
    }

    function matchWords(tokens, found) {
        for (let start = 0; start < tokens.length; start++) {
            for (const { term, tokens: rule } of [...singles, ...(byFirstWord.get(tokens[start]) || [])]) {
                if (rule.every((word, offset) => {
                    const actual = tokens[start + offset];
                    return word === actual || (actual && offset === rule.length - 1 &&
                        (plural(word) === actual || plural(actual) === word));
                })) found.add(term);
            }
        }
    }

    function matches(record) {
        if (!terms.length || !record) return noMatches;
        const cached = listingText(record);
        if (cached.revision === revision) return cached.matches;
        const found = new Set();
        for (const tokens of cached.fields) matchWords(tokens, found);
        cached.revision = revision;
        cached.matches = found.size ? [...found] : noMatches;
        return cached.matches;
    }

    function subscribe(listener) {
        subscribers.add(listener);
        return () => subscribers.delete(listener);
    }

    function createEditor() {
        const element = document.createElement("details");
        element.className = "forger-keyword-skips";
        const summary = document.createElement("summary");
        summary.textContent = "Skip listings by keyword";
        const label = document.createElement("label");
        label.textContent = "Words or phrases in the title or brand, one per line";
        const input = document.createElement("textarea");
        input.rows = 4;
        input.disabled = true;
        label.append(input);
        const save = document.createElement("button");
        save.type = "button";
        save.textContent = "Save keywords";
        save.disabled = true;
        const status = document.createElement("span");
        status.setAttribute("role", "status");
        element.append(summary, label, save, status);
        let before = "";
        function sync() {
            if (input.value === before) input.value = before = terms.join("\n");
            summary.textContent = terms.length ? `Skip listings by keyword (${terms.length})` : "Skip listings by keyword";
        }
        const dispose = subscribe(sync);
        function load() {
            ready().then(() => {
                sync();
                save.disabled = input.disabled = false;
                status.textContent = "";
            }, () => { status.textContent = "Could not load keywords. Reopen this control to retry."; });
        }
        element.addEventListener("toggle", () => { if (element.open && input.disabled) load(); });
        input.addEventListener("keydown", event => { if (event.key === "Enter") event.stopPropagation(); });
        save.addEventListener("click", async () => {
            save.disabled = input.disabled = true;
            try {
                const startedAt = revision;
                const response = await chrome.runtime.sendMessage({ cmd: command, before, after: input.value });
                if (!response?.terms) throw new Error(response?.error);
                if (revision === startedAt) publish(response.terms);
                input.value = before = terms.join("\n");
                status.textContent = "Keywords saved.";
            } catch {
                status.textContent = "Could not save the keyword list. Try again.";
            } finally {
                save.disabled = input.disabled = false;
            }
        });
        load();
        return { element, dispose };
    }

    function createReview() {
        const element = document.createElement("details");
        element.className = "forger-keyword-skips";
        element.hidden = true;
        const summary = document.createElement("summary");
        const results = document.createElement("ul");
        const more = document.createElement("button");
        more.type = "button";
        more.textContent = "Show more skipped listings";
        element.append(summary, results, more);
        let records = [];
        let limit = 100;
        let renderRevision = -1;
        function render() {
            if (!element.open) return;
            results.replaceChildren(...records.slice(0, limit).map(record => {
                const item = document.createElement("li");
                item.textContent = `${globalThis.productorSearchPage.productLabel(record)} · Matched ${matches(record).join(", ")}`;
                return item;
            }));
            more.hidden = limit >= records.length;
        }
        element.addEventListener("toggle", render);
        more.addEventListener("click", () => { limit += 100; render(); });
        return {
            element,
            update(skipped) {
                const changed = records.length !== skipped.length || skipped.some((record, index) => record !== records[index]);
                records = skipped;
                element.hidden = !records.length;
                summary.textContent = `${records.length.toLocaleString()} skipped by keyword`;
                if (changed || renderRevision !== revision) render();
                renderRevision = revision;
            },
        };
    }

    globalThis.productorKeywordSkips = { ready, matches, exclusionTerms, isExcluded, repeatedWords, subscribe, createEditor, createReview,
        get revision() { return revision; } };
})();
