/* Nota Sihat — persistent dark mode controller */
(() => {
    "use strict";

    const STORAGE_KEY = "nota-sihat-theme";
    const root = document.documentElement;
    const colorSchemeQuery = window.matchMedia
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;

    const readSavedTheme = () => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            return saved === "light" || saved === "dark" ? saved : null;
        } catch (error) {
            return null;
        }
    };

    let savedTheme = readSavedTheme();

    const getPreferredTheme = () => {
        if (savedTheme) return savedTheme;
        return colorSchemeQuery && colorSchemeQuery.matches ? "dark" : "light";
    };

    const applyTheme = (theme) => {
        const nextTheme = theme === "dark" ? "dark" : "light";
        root.setAttribute("data-theme", nextTheme);
        root.style.colorScheme = nextTheme;
        return nextTheme;
    };

    // Apply before the page is painted to avoid a flash of the wrong theme.
    applyTheme(getPreferredTheme());

    const updateToggle = (button, theme) => {
        const isDark = theme === "dark";
        const icon = button.querySelector(".theme-toggle-icon");
        const label = button.querySelector(".theme-toggle-text");

        button.setAttribute("aria-pressed", String(isDark));
        button.setAttribute("aria-label", isDark ? "Aktifkan mod cerah" : "Aktifkan mod gelap");
        button.setAttribute("title", isDark ? "Tukar kepada mod cerah" : "Tukar kepada mod gelap");

        if (icon) icon.textContent = isDark ? "☀" : "☾";
        if (label) label.textContent = isDark ? "Mod cerah" : "Mod gelap";
    };

    const bindThemeControls = () => {
        const buttons = document.querySelectorAll("[data-theme-toggle]");
        let currentTheme = root.getAttribute("data-theme") || getPreferredTheme();

        buttons.forEach((button) => {
            updateToggle(button, currentTheme);
            button.addEventListener("click", () => {
                currentTheme = currentTheme === "dark" ? "light" : "dark";
                applyTheme(currentTheme);
                savedTheme = currentTheme;

                try {
                    window.localStorage.setItem(STORAGE_KEY, currentTheme);
                } catch (error) {
                    // Theme still works for this page if storage is unavailable.
                }

                buttons.forEach((control) => updateToggle(control, currentTheme));
            });
        });

        if (colorSchemeQuery) {
            const handleSystemThemeChange = (event) => {
                if (savedTheme) return;
                currentTheme = applyTheme(event.matches ? "dark" : "light");
                buttons.forEach((button) => updateToggle(button, currentTheme));
            };

            if (typeof colorSchemeQuery.addEventListener === "function") {
                colorSchemeQuery.addEventListener("change", handleSystemThemeChange);
            } else if (typeof colorSchemeQuery.addListener === "function") {
                colorSchemeQuery.addListener(handleSystemThemeChange);
            }
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindThemeControls, { once: true });
    } else {
        bindThemeControls();
    }
})();
