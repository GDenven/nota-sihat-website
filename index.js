(() => {
    "use strict";

    // Update the copyright year without requiring a page-specific script.
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Native responsive navigation.
    const navToggle = document.querySelector(".navbar-toggler");
    const navCollapse = navToggle
        ? document.getElementById(navToggle.getAttribute("aria-controls") || "navbarCollapse")
        : null;

    if (navToggle && navCollapse) {
        const navBar = navToggle.closest(".navbar");
        const mobileMenuQuery = window.matchMedia("(max-width: 991.98px)");
        const setMenuOpen = (isOpen) => {
            navCollapse.classList.toggle("is-open", isOpen);
            navToggle.setAttribute("aria-expanded", String(isOpen));

            // Keep the expanded fixed header from covering the banner content.
            if (mobileMenuQuery.matches && navBar) {
                document.body.style.paddingTop = isOpen ? `${navBar.offsetHeight}px` : "";
            }
        };

        navToggle.addEventListener("click", () => {
            setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
        });

        navCollapse.querySelectorAll("a[href]").forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        });

        document.addEventListener("pointerdown", (event) => {
            if (navToggle.getAttribute("aria-expanded") === "true" &&
                !navCollapse.contains(event.target) && !navToggle.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        const desktopBreakpoint = window.matchMedia("(min-width: 992px)");
        desktopBreakpoint.addEventListener("change", (event) => {
            if (event.matches) {
                setMenuOpen(false);
                document.body.style.paddingTop = "";
            }
        });
    }
})();
