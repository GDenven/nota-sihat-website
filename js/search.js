(() => {
    "use strict";

    // This file lives in /js/, so its parent directory is the site root.
    const scriptUrl = document.currentScript ? document.currentScript.src : window.location.href;
    const siteRoot = new URL("../", scriptUrl);

    const searchForm = document.getElementById("site-search-form");
    const searchInput = document.getElementById("site-search-input");
    const searchResults = document.getElementById("site-search-results");
    const searchWrap = document.querySelector(".site-search-wrap");

    if (!searchForm || !searchInput || !searchResults || !searchWrap) {
        return;
    }

    let searchIndexPromise = null;
    let latestQuery = "";
    let debounceTimer = null;

    const normalizeText = (value) => String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("ms")
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();

    const loadSearchIndex = () => {
        if (!searchIndexPromise) {
            const indexUrl = new URL("data/search-index.json", siteRoot);
            searchIndexPromise = fetch(indexUrl, { cache: "force-cache" })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Search index could not be loaded.");
                    }
                    return response.json();
                })
                .catch((error) => {
                    searchIndexPromise = null;
                    throw error;
                });
        }
        return searchIndexPromise;
    };

    const hideResults = () => {
        searchResults.hidden = true;
        searchInput.setAttribute("aria-expanded", "false");
    };

    const showStatus = (message) => {
        searchResults.replaceChildren();
        const status = document.createElement("div");
        status.className = "search-results-status";
        status.textContent = message;
        searchResults.appendChild(status);
        searchResults.hidden = false;
        searchInput.setAttribute("aria-expanded", "true");
    };

    const scoreEntry = (entry, tokens, phrase) => {
        const title = normalizeText(entry.title);
        const content = normalizeText(entry.content);
        let matchedTokens = 0;
        let score = 0;

        tokens.forEach((token) => {
            if (title.includes(token)) {
                score += 12;
                matchedTokens += 1;
            } else if (content.includes(token)) {
                score += 3;
                matchedTokens += 1;
            }
        });

        if (matchedTokens !== tokens.length) {
            return 0;
        }

        if (title.includes(phrase)) {
            score += 18;
        } else if (content.includes(phrase)) {
            score += 7;
        }

        return score;
    };

    const createResult = (entry) => {
        const link = document.createElement("a");
        link.className = "search-result-item";
        link.href = new URL(entry.url, siteRoot).href;
        link.setAttribute("role", "option");

        const title = document.createElement("span");
        title.className = "search-result-title";
        title.textContent = entry.title;

        const excerpt = document.createElement("span");
        excerpt.className = "search-result-excerpt";
        excerpt.textContent = entry.excerpt || "Buka halaman ini untuk membaca nota berkaitan.";

        link.append(title, excerpt);
        return link;
    };

    const runSearch = async (rawQuery) => {
        const query = String(rawQuery || "").trim();
        latestQuery = query;
        const normalizedQuery = normalizeText(query);

        if (!normalizedQuery) {
            hideResults();
            return;
        }

        if (normalizedQuery.length < 2) {
            showStatus("Taip sekurang-kurangnya 2 aksara untuk memulakan carian.");
            return;
        }

        showStatus("Sedang mencari nota...");

        try {
            const entries = await loadSearchIndex();
            if (query !== latestQuery) {
                return;
            }

            const tokens = [...new Set(normalizedQuery.split(" ").filter(Boolean))];
            const matches = entries
                .map((entry) => ({
                    entry,
                    score: scoreEntry(entry, tokens, normalizedQuery)
                }))
                .filter((item) => item.score > 0)
                .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, "ms"))
                .slice(0, 8);

            searchResults.replaceChildren();

            if (matches.length === 0) {
                const status = document.createElement("div");
                status.className = "search-results-status";
                status.textContent = `Tiada nota ditemui untuk “${query}”. Cuba kata kunci lain.`;
                searchResults.appendChild(status);
            } else {
                const status = document.createElement("div");
                status.className = "search-results-status";
                status.textContent = `${matches.length} hasil carian paling berkaitan`;
                searchResults.appendChild(status);

                matches.forEach(({ entry }) => {
                    searchResults.appendChild(createResult(entry));
                });
            }

            searchResults.hidden = false;
            searchInput.setAttribute("aria-expanded", "true");
        } catch (error) {
            if (query !== latestQuery) {
                return;
            }
            showStatus("Carian tidak dapat dimuatkan. Sila muat semula halaman dan cuba lagi.");
        }
    };

    searchInput.addEventListener("input", () => {
        window.clearTimeout(debounceTimer);
        const query = searchInput.value;
        if (!query.trim()) {
            latestQuery = "";
            hideResults();
            return;
        }
        debounceTimer = window.setTimeout(() => runSearch(query), 160);
    });

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        window.clearTimeout(debounceTimer);
        runSearch(searchInput.value);
    });

    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            hideResults();
            searchInput.blur();
        } else if (event.key === "ArrowDown" && !searchResults.hidden) {
            const firstResult = searchResults.querySelector(".search-result-item");
            if (firstResult) {
                event.preventDefault();
                firstResult.focus();
            }
        }
    });

    document.addEventListener("pointerdown", (event) => {
        if (!searchWrap.contains(event.target)) {
            hideResults();
        }
    });
})();
