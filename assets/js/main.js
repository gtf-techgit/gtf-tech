
document.addEventListener("DOMContentLoaded", () => {
    const contactModal = document.querySelector(".contact-modal");
    const contactModalClose = contactModal?.querySelector(".contact-modal__close");

    document.querySelectorAll('a[href="#contact"], a[href="#contact-form"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            if (!(contactModal instanceof HTMLDialogElement)) {
                return;
            }

            event.preventDefault();
            contactModal.showModal();
            contactModal.querySelector("input")?.focus();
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
