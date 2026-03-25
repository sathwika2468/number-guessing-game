// Activity 4 - JavaScript Number Guessing Game
// Sathwika Nevoori

var randomNumber;
var maxAttempts = 3;
var currentAttempt = 0;
var gameOver = false;

function startGame() {
  // Generate a random number from 1 to 10
  randomNumber = Math.floor(Math.random() * 10) + 1;
  currentAttempt = 0;
  gameOver = false;

  // Switch screens
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("game-screen").style.display = "block";

  // Reset dots
  for (var i = 1; i <= 3; i++) {
    var dot = document.getElementById("dot" + i);
    dot.className = "dot";
  }

  // Clear message and input
  showMessage("", "");
  document.getElementById("guess-input").value = "";
  document.getElementById("game-emoji").textContent = "🤔";
  document.getElementById("guess-input").disabled = false;
}

function checkGuess() {
  if (gameOver) return;

  // Get the user's guess and convert to a number
  var userInput = document.getElementById("guess-input").value;
  var guess = Number(userInput);

  // Validate input
  if (userInput === "" || guess < 1 || guess > 10 || isNaN(guess)) {
    showMessage("⚠️ Please enter a number between 1 and 10.", "high");
    return;
  }

  currentAttempt++;

  // Mark the dot as used
  var dot = document.getElementById("dot" + currentAttempt);
  dot.classList.add("used");

  // Check the guess using if, else if, and else
  if (guess === randomNumber) {
    dot.classList.remove("used");
    dot.classList.add("win");
    document.getElementById("game-emoji").textContent = "🎉";
    showMessage("🎉 Correct! The number was " + randomNumber + "! You got it in " + currentAttempt + " attempt(s)!", "win");
    endGame();
  } else if (guess > randomNumber) {
    // Too high
    document.getElementById("game-emoji").textContent = "📉";
    showMessage("📉 Too high! Try a lower number.", "high");
  } else {
    // Too low
    document.getElementById("game-emoji").textContent = "📈";
    showMessage("📈 Too low! Try a higher number.", "low");
  }

  // Clear input for next guess
  document.getElementById("guess-input").value = "";

  // If out of attempts and not won
  if (currentAttempt >= maxAttempts && !gameOver) {
    document.getElementById("game-emoji").textContent = "😔";
    showMessage("😔 Game Over! The correct number was " + randomNumber + ". Better luck next time!", "lose");
    endGame();
  }
}

function endGame() {
  gameOver = true;
  document.getElementById("guess-input").disabled = true;
}

function resetGame() {
  document.getElementById("start-screen").style.display = "block";
  document.getElementById("game-screen").style.display = "none";
}

function showMessage(text, type) {
  var msg = document.getElementById("message");
  msg.textContent = text;
  msg.className = "message";
  if (type) {
    msg.classList.add("show");
    msg.classList.add(type);
  }
}