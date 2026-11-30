
document.addEventListener("DOMContentLoaded", () => {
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
