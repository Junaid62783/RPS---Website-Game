// =================================
// ROCK PAPER SCISSORS GAME
// =================================

// Check Login
const loggedInUser = localStorage.getItem("loggedInUser");

if (!loggedInUser) {
  window.location.href = "index.html";
}

// Player Name
document.getElementById("playerName").textContent = loggedInUser;
document.getElementById("welcomeName").textContent = loggedInUser;

// HTML Elements
const choiceButtons = document.querySelectorAll(".choice-btn");

const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");

const resultText = document.getElementById("resultText");
const resultMessage = document.getElementById("resultMessage");

const winsDisplay = document.getElementById("wins");
const lossesDisplay = document.getElementById("losses");
const drawsDisplay = document.getElementById("draws");

const resetBtn = document.getElementById("resetBtn");
const logoutBtn = document.getElementById("logoutBtn");

// Game Choices

const choices = ["rock", "paper", "scissors"];

// Game Images
const choiceImages = {
  rock: "assets/Rock Icon.png",
  paper: "assets/Paper Icon.png",
  scissors: "assets/Scissors Icon.png",
};

// Score Storage
let scores = JSON.parse(localStorage.getItem("rpsScores_" + loggedInUser)) || {
  wins: 0,
  losses: 0,
  draws: 0,
};

// Update Scoreboard
function updateScore() {
  winsDisplay.textContent = scores.wins;
  lossesDisplay.textContent = scores.losses;
  drawsDisplay.textContent = scores.draws;

  localStorage.setItem("rpsScores_" + loggedInUser, JSON.stringify(scores));
}

// Computer Choice
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);

  return choices[randomIndex];
}

// Main Game Function
function playGame(userChoice) {
  const computer = getComputerChoice();

  // Display Player Image
  playerChoice.innerHTML = `
    <img src="${choiceImages[userChoice]}" alt="${userChoice}">
`;

  // Display Computer Image
  computerChoice.innerHTML = `
    <img src="${choiceImages[computer]}" alt="${computer}">
`;

  // Game Logic
  if (userChoice === computer) {
    scores.draws++;

    resultText.textContent = "It's a Draw! 🤝";
    resultMessage.textContent = "Both selected " + userChoice + ".";
  } else if (
    (userChoice === "rock" && computer === "scissors") ||
    (userChoice === "paper" && computer === "rock") ||
    (userChoice === "scissors" && computer === "paper")
  ) {
    scores.wins++;

    resultText.textContent = "You Won! 🎉";
    resultMessage.textContent = "Great move! You defeated the computer.";
  } else {
    scores.losses++;

    resultText.textContent = "You Lost! 😔";
    resultMessage.textContent = "Computer wins! Try again.";
  }

  // Update Score
  updateScore();
}

// Choice Button Events
choiceButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const userChoice = this.dataset.choice;

    playGame(userChoice);
  });
});

// Reset Score
resetBtn.addEventListener("click", function () {
  const confirmReset = confirm("Are you sure you want to reset your score?");

  if (confirmReset) {
    scores = {
      wins: 0,
      losses: 0,
      draws: 0,
    };

   playerChoice.innerHTML = "❔";
   computerChoice.innerHTML = "🤖";

    resultText.textContent = "Score Reset Successfully!";
    resultMessage.textContent = "Start a new game!";

    updateScore();
  }
});

// Logout
logoutBtn.addEventListener("click", function () {
  const confirmLogout = confirm("Are you sure you want to logout?");

  if (confirmLogout) {
    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";
  }
});

// Load Saved Score
updateScore();
