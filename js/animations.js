
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // TYPING ANIMATION
    // =========================

    const texts = [
        "build modern web apps.",
        "solve real-world problems.",
        "create scalable systems."
    ];

    const typingElement = document.querySelector("#typing");

    if (typingElement) {
        let count = 0;
        let index = 0;

        function typeEffect() {
            const currentText = texts[count];

            typingElement.textContent =
                currentText.slice(0, ++index) + " |";

            if (index === currentText.length) {
                count = (count + 1) % texts.length;
                index = 0;
                setTimeout(typeEffect, 1500);
            } else {
                setTimeout(typeEffect, 80);
            }
        }

        typeEffect();
    }


    // =========================
    // SCROLL REVEAL
    // ABOUT + EXPERIENCE
    // =========================

    const revealElements = document.querySelectorAll(
        ".about-text, .about-skills, .timeline-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observerInstance.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.1
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    }

});
