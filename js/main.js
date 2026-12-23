
/* =====================================================
   MAIN.JS
   Navigation, Theme Management and Contact Form
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // MOBILE NAVIGATION
    // =================================

    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    if (hamburger && navLinks) {

        // Open and close menu
        hamburger.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            hamburger.classList.toggle("open", isOpen);

            hamburger.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            hamburger.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after selecting a navigation option
        navItems.forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                hamburger.classList.remove("open");

                hamburger.setAttribute("aria-expanded", "false");
                hamburger.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", (event) => {

            if (
                !hamburger.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("active");
                hamburger.classList.remove("open");

                hamburger.setAttribute("aria-expanded", "false");
                hamburger.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

        // Close menu when pressing Escape
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");
                hamburger.classList.remove("open");

                hamburger.setAttribute("aria-expanded", "false");
                hamburger.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

    }


    /* =================================================
       DARK / LIGHT THEME MANAGEMENT
    ================================================= */

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle
        ? themeToggle.querySelector("i")
        : null;

    const root = document.documentElement;

    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const systemTheme = window.matchMedia(
        "(prefers-color-scheme: light)"
    );

    const THEME_STORAGE_KEY = "portfolio-theme";


    // Read saved theme preference

    function getSavedTheme() {

        try {

            return localStorage.getItem(THEME_STORAGE_KEY);

        } catch (error) {

            return null;

        }

    }


    // Determine the active theme

    function getPreferredTheme() {

        const savedTheme = getSavedTheme();

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }

        return systemTheme.matches ? "light" : "dark";

    }


    // Apply theme

    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);

        if (themeIcon) {

            if (theme === "dark") {

                themeIcon.className = "fa-solid fa-sun";

                themeToggle.setAttribute(
                    "aria-label",
                    "Switch to light theme"
                );

                themeToggle.setAttribute(
                    "title",
                    "Switch to light theme"
                );

            } else {

                themeIcon.className = "fa-solid fa-moon";

                themeToggle.setAttribute(
                    "aria-label",
                    "Switch to dark theme"
                );

                themeToggle.setAttribute(
                    "title",
                    "Switch to dark theme"
                );

            }

        }

        if (themeMeta) {

            themeMeta.setAttribute(
                "content",
                theme === "dark" ? "#0B1220" : "#F8FAFC"
            );

        }

    }


    // Initialize theme

    applyTheme(getPreferredTheme());


    // Manual theme toggle

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme = root.getAttribute("data-theme");

            const newTheme = currentTheme === "dark"
                ? "light"
                : "dark";

            try {

                localStorage.setItem(
                    THEME_STORAGE_KEY,
                    newTheme
                );

            } catch (error) {

                console.warn("Unable to save theme preference.");

            }

            applyTheme(newTheme);

        });

    }


    // Follow operating system changes when no manual override exists

    function handleSystemThemeChange() {

        const savedTheme = getSavedTheme();

        if (savedTheme !== "light" && savedTheme !== "dark") {

            applyTheme(
                systemTheme.matches ? "light" : "dark"
            );

        }

    }

    if (typeof systemTheme.addEventListener === "function") {

        systemTheme.addEventListener(
            "change",
            handleSystemThemeChange
        );

    } else if (typeof systemTheme.addListener === "function") {

        // Compatibility with older browsers

        systemTheme.addListener(handleSystemThemeChange);

    }


    /* =================================================
       CONTACT FORM
    ================================================= */

    const form = document.getElementById("contactForm");

    const result = document.getElementById("result");

    const submitButton = form
        ? form.querySelector('button[type="submit"]')
        : null;

    if (form && result && submitButton) {

        const submitText = submitButton.querySelector("span");

        const submitIcon = submitButton.querySelector("i");

        const originalText = submitText
            ? submitText.textContent
            : "Send Message";


        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (!form.reportValidity()) {
                return;
            }

            // Prevent duplicate submissions

            if (submitButton.disabled) {
                return;
            }

            submitButton.disabled = true;

            if (submitText) {
                submitText.textContent = "Sending...";
            }

            if (submitIcon) {
                submitIcon.className = "fa-solid fa-spinner fa-spin";
            }

            result.textContent = "Sending your message...";
            result.style.color = "var(--accent-secondary)";


            try {

                const formData = new FormData(form);

                const response = await fetch(
                    "https://api.web3forms.com/submit",
                    {
                        method: "POST",
                        body: formData
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {

                    throw new Error(
                        data.message || "Unable to send your message."
                    );

                }


                // Success

                result.textContent =
                    "Message sent successfully! Thank you for contacting me.";

                result.style.color = "#16A34A";

                form.reset();

            } catch (error) {

                console.error("Contact form error:", error);

                result.textContent =
                    "Unable to send your message. Please try again later.";

                result.style.color = "#EF4444";

            } finally {

                submitButton.disabled = false;

                if (submitText) {
                    submitText.textContent = originalText;
                }

                if (submitIcon) {
                    submitIcon.className = "fa-solid fa-paper-plane";
                }

            }

        });

    }


    /* =================================================
       DYNAMIC COPYRIGHT YEAR
    ================================================= */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

});
