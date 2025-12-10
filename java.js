const board = document.getElementById("game-board");
const resetButton = document.getElementById("reset-button");

let cards = [];
let opened = [];
let matchedCount = 0;

const emojis = ["😎", "🔥", "⚡", "🎯", "🚀", "🎮", "⭐", "💎"];
let gameSet = [...emojis, ...emojis];

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startGame() {
    board.innerHTML = "";
    opened = [];
    matchedCount = 0;

    cards = shuffle(gameSet);

    cards.forEach((emoji) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.emoji = emoji;
        card.innerText = emoji;

        card.addEventListener("click", () => flipCard(card));

        board.appendChild(card);
    });
}

function flipCard(card) {
    if (
        opened.length === 2 ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) return;

    card.classList.add("flipped");
    opened.push(card);

    if (opened.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    const [a, b] = opened;

    if (a.dataset.emoji === b.dataset.emoji) {
        a.classList.add("matched");
        b.classList.add("matched");

        matchedCount += 2;

        if (matchedCount === gameSet.length) {
            setTimeout(() => alert("You win!"), 300);
        }
    } else {
        setTimeout(() => {
            a.classList.remove("flipped");
            b.classList.remove("flipped");
        }, 700);
    }

    opened = [];
}

resetButton.addEventListener("click", startGame);

startGame();
