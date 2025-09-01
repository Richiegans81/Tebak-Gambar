const lobby = document.getElementById("lobby");
const gameScreen = document.getElementById("gameScreen");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");
const gameBoard = document.getElementById("gameBoard");
const timerDisplay = document.getElementById("timer");
const movesDisplay = document.getElementById("moves");

let cards = ["🍎","🍌","🍇","🍉","🍓","🍒","🍍"];
cards = [...cards, ...cards]; // duplicate pairs
cards.push("⭐"); // extra dummy biar 15 kartu

let flippedCards = [];
let matched = 0;
let moves = 0;
let timer = 0;
let timerInterval;

// Start game
playBtn.addEventListener("click", () => {
  lobby.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  startGame();
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); // scroll ke bawah
});

restartBtn.addEventListener("click", startGame);

function startGame() {
  // reset
  gameBoard.innerHTML = "";
  flippedCards = [];
  matched = 0;
  moves = 0;
  timer = 0;
  clearInterval(timerInterval);
  timerDisplay.textContent = `Time: 0s`;
  movesDisplay.textContent = `Moves: 0`;

  // shuffle
  let shuffled = cards.sort(() => 0.5 - Math.random());

  // render
  shuffled.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.textContent = "";
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });

  // start timer
  timerInterval = setInterval(() => {
    timer++;
    timerDisplay.textContent = `Time: ${timer}s`;
  }, 1000);
}

function flipCard() {
  if (this.classList.contains("flipped") || this.classList.contains("matched")) return;
  if (flippedCards.length === 2) return;

  this.textContent = this.dataset.symbol;
  this.classList.add("flipped");
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    moves++;
    movesDisplay.textContent = `Moves: ${moves}`;
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.symbol === card2.dataset.symbol) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matched += 2;
    flippedCards = [];

    if (matched === cards.length - 1) { // dummy excluded
      clearInterval(timerInterval);
      setTimeout(() => alert(`Daebak! 🎉 Completed in ${moves} moves & ${timer}s!`), 500);
    }
  } else {
    setTimeout(() => {
      card1.textContent = "";
      card2.textContent = "";
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
    }, 800);
  }
}
