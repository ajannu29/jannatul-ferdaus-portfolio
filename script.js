
document.addEventListener("DOMContentLoaded", function () {

    // 1. PAGE NAVIGATION

    const navButtons = document.querySelectorAll(".nav-btn");
    const pages = document.querySelectorAll(".page");
    const goButtons = document.querySelectorAll("[data-go]");

    function showPage(pageName) {

        const selectedPage = document.getElementById(pageName);

        if (!selectedPage) return;

        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        navButtons.forEach(function (button) {
            button.classList.remove("active");
        });

        selectedPage.classList.add("active");

        const activeButton = document.querySelector(
            '.nav-btn[data-page="' + pageName + '"]'
        );

        if (activeButton) {
            activeButton.classList.add("active");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    navButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            showPage(button.dataset.page);
        });
    });

    goButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            showPage(button.dataset.go);
        });
    });


    // 2. TYPING ANIMATION

    const typingText = document.getElementById("typing-text");

    if (typingText) {

        const phrases = [
            "Curious Mind. Creative Soul.",
            "A Little Mysterious.",
            "A Mixture of Everything.",
            "Dream. Create. Explore.",
            "Always Learning. Always Growing."
        ];

        let phraseIndex = 0;
        let letterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentPhrase = phrases[phraseIndex];

            typingText.textContent = currentPhrase.substring(
                0,
                letterIndex
            );

            if (!deleting) {

                letterIndex++;

                if (letterIndex > currentPhrase.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1500);
                    return;
                }

            } else {

                letterIndex--;

                if (letterIndex < 0) {
                    letterIndex = 0;
                    deleting = false;

                    phraseIndex =
                        (phraseIndex + 1) % phrases.length;
                }
            }

            setTimeout(typeEffect, deleting ? 45 : 85);
        }

        typeEffect();
    }


    // 3. 3D MOUSE MOVEMENT

    const visual = document.getElementById("hero-visual");
    const profile = document.getElementById("profile-frame");

    if (
        visual &&
        profile &&
        window.matchMedia("(hover: hover)").matches
    ) {

        visual.addEventListener("mousemove", function (event) {

            const rect = visual.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            profile.style.animation = "none";

            profile.style.transform =
                "rotateY(" + (x * 25) + "deg) " +
                "rotateX(" + (-y * 20) + "deg) " +
                "translateY(-8px)";
        });

        visual.addEventListener("mouseleave", function () {
            profile.style.transform = "";
            profile.style.animation = "";
        });
    }


    // 4. FLOATING PARTICLES

    const particleContainer = document.getElementById("particles");

    if (particleContainer) {

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";
            particle.style.top = Math.random() * 100 + "%";

            particle.style.animationDelay =
                Math.random() * 8 + "s";

            particle.style.animationDuration =
                (5 + Math.random() * 7) + "s";

            particleContainer.appendChild(particle);
        }
    }


    // 5. 3D CARD HOVER EFFECT

    const cards = document.querySelectorAll(".content-card");

    cards.forEach(function (card) {

        card.addEventListener("mousemove", function (event) {

            if (!window.matchMedia("(hover: hover)").matches) return;

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 5;
            const rotateX = (0.5 - y) * 5;

            card.style.transform =
                "translateY(-7px) rotateX(" +
                rotateX + "deg) rotateY(" +
                rotateY + "deg)";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "";
        });
    });


    // 6. INITIAL PAGE

    showPage("home");

});
