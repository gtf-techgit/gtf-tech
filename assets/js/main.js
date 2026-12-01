
document.addEventListener("DOMContentLoaded", () => {
    const contactModal = document.querySelector(".contact-modal");
    const contactModalClose = contactModal?.querySelector(".contact-modal__close");
    let contactSource = "contact";

    document.querySelectorAll('a[href="#contact"], a[href="#contact-form"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            if (!(contactModal instanceof HTMLDialogElement)) {
                return;
            }

            event.preventDefault();
            contactSource = link.dataset.contactSource === "portfolio" ? "portfolio" : "contact";
            contactModal.showModal();
            contactModal.querySelector("input")?.focus();
        });
    });

    document.querySelectorAll(".contact-form").forEach((form) => {
        form.addEventListener("submit", () => {
            const thankYouUrl = new URL("thank-you.html", window.location.href);
            thankYouUrl.searchParams.set("source", contactSource);
            window.location.href = thankYouUrl.href;
        });
    });

    contactModalClose?.addEventListener("click", () => {
        if (contactModal instanceof HTMLDialogElement) {
            contactModal.close();
        }
    });

    contactModal?.addEventListener("click", (event) => {
        if (event.target === contactModal && contactModal instanceof HTMLDialogElement) {
            contactModal.close();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && contactModal instanceof HTMLDialogElement && contactModal.open) {
            event.preventDefault();
            contactModal.close();
        }
    });

    const countdown = document.querySelector("[data-thank-you-countdown]");
    if (countdown) {
        const source = new URLSearchParams(window.location.search).get("source");
        const destination = source === "portfolio"
            ? "https://www.gtftechnologies.com/work/portfolio/websites_landing_pages"
            : "https://www.gtftechnologies.com";
        const continueLink = document.querySelector("[data-thank-you-destination]");

        if (continueLink instanceof HTMLAnchorElement) {
            continueLink.href = destination;
        }

        let seconds = 5;
        countdown.textContent = String(seconds);

        const countdownTimer = window.setInterval(() => {
            seconds -= 1;
            countdown.textContent = String(seconds);

            if (seconds === 0) {
                window.clearInterval(countdownTimer);
                window.location.href = destination;
            }
        }, 1000);
    }

    const cards = document.querySelectorAll(
        ".client-card__back"
    );

    const colors = [
        "#1ba8d5", // Blue
        "#e83a9a", // Pink
        "#ffe938", // Yellow
    ];

    let previousColor = -1;

    cards.forEach((card) => {
        let randomColor;

        // Avoid consecutive cards having the same color
        do {
            randomColor = Math.floor(
                Math.random() * colors.length
            );
        } while (randomColor === previousColor);

        card.style.backgroundColor = colors[randomColor];

        // Yellow needs dark text for readability
        card.style.color =
            colors[randomColor] === "#ffe938"
                ? "#08090d"
                : "#ffffff";

        previousColor = randomColor;
    });
});
