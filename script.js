/* =========================================
   MA LA YUHKA
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. DARK MODE
    ========================================= */

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const body = document.body;

    // قراءة الوضع المحفوظ
    const savedTheme = localStorage.getItem("ma-la-yuhka-theme");

    if (savedTheme === "dark") {
        body.classList.add("dark");

        if (themeIcon) {
            themeIcon.textContent = "☀";
        }
    } else {
        body.classList.remove("dark");

        if (themeIcon) {
            themeIcon.textContent = "☾";
        }
    }

    // التبديل بين الوضعين
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {

            body.classList.toggle("dark");

            const isDark = body.classList.contains("dark");

            localStorage.setItem(
                "ma-la-yuhka-theme",
                isDark ? "dark" : "light"
            );

            if (themeIcon) {
                themeIcon.textContent = isDark ? "☀" : "☾";
            }

        });
    }


    /* =========================================
       2. READING PROGRESS BAR
    ========================================= */

    const progressBar = document.getElementById("progress-bar");

    function updateReadingProgress() {

        if (!progressBar) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (documentHeight <= 0) {
            progressBar.style.width = "0%";
            return;
        }

        const progress =
            (scrollTop / documentHeight) * 100;

        progressBar.style.width =
            Math.min(progress, 100) + "%";
    }

    window.addEventListener(
        "scroll",
        updateReadingProgress,
        { passive: true }
    );

    updateReadingProgress();


    /* =========================================
       3. CURRENT YEAR
    ========================================= */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =========================================
       4. SMOOTH SCROLL
    ========================================= */

    const navigationLinks = document.querySelectorAll(
        '.main-nav a[href^="#"]'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            const targetElement =
                document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =========================================
       5. REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".content-section, .featured-quote, .closing-question, .about-inner"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    }


    /* =========================================
       6. KEYBOARD ACCESSIBILITY
    ========================================= */

    if (themeToggle) {

        themeToggle.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();
                themeToggle.click();
            }

        });

    }


    /* =========================================
       7. PAGE INITIALIZATION
    ========================================= */

    document.documentElement.classList.add("js-enabled");

    console.log("Ma La Yuhka — Website initialized successfully.");

});