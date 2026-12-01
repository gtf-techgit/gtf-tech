
document.addEventListener("DOMContentLoaded", () => {
    window.itiInstances = {};
    if (window.intlTelInput) {
        document.querySelectorAll(".contact-form input[type='tel']").forEach((input) => {
            window.itiInstances[input.id] = window.intlTelInput(input, {
                initialCountry: "in",
                separateDialCode: true,
                utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
            });
        });
    }

    const thankYouDestinations = {
        portfolio: "https://www.gtftechnologies.com/work/portfolio/creatives",
        "strategic-brand-communication": "https://www.gtftechnologies.com/services/brand-strategy",
        "marketing-collaterals": "https://www.gtftechnologies.com/services/social-media-amplification",
        "websites-designing": "https://www.gtftechnologies.com/services/website-creative",
        "ai-content-creation-marketing": "https://www.gtftechnologies.com/services/ai-innovation",
    };
    const getThankYouDestination = (source) =>
        Object.prototype.hasOwnProperty.call(thankYouDestinations, source)
            ? thankYouDestinations[source]
            : "";
    const contactModal = document.querySelector(".contact-modal");
    const contactModalClose = contactModal?.querySelector(".contact-modal__close");

    document.querySelectorAll('a[href="#contact"], a[href="#contact-form"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            if (!(contactModal instanceof HTMLDialogElement)) {
                return;
            }

            event.preventDefault();
            const modalForm = contactModal.querySelector(".contact-form");
            const source = link.dataset.contactSource;
            if (getThankYouDestination(source)) {
                modalForm.dataset.contactSource = source;
            } else {
                delete modalForm.dataset.contactSource;
            }
            contactModal.showModal();
            contactModal.querySelector('input:not([type="hidden"])')?.focus();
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
        const destination = getThankYouDestination(source);
        const continueLink = document.querySelector("[data-thank-you-destination]");

        if (destination && continueLink instanceof HTMLAnchorElement) {
            continueLink.href = destination;
        }

        const redirectMessage = countdown.closest(".thank-you-redirect");
        if (destination) {
            if (redirectMessage) {
                redirectMessage.hidden = false;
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
