

var randomNumber;
var maxAttempts = 3;
var currentAttempt = 0;
var gameOver = false;

function startGame() {

  randomNumber = Math.floor(Math.random() * 10) + 1;
  currentAttempt = 0;
  gameOver = false;

 
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("game-screen").style.display = "block";

 
  for (var i = 1; i <= 3; i++) {
    var dot = document.getElementById("dot" + i);
    dot.className = "dot";
  }

  showMessage("", "");
  document.getElementById("guess-input").value = "";
  document.getElementById("game-emoji").textContent = "🤔";
  document.getElementById("guess-input").disabled = false;
}

function checkGuess() {
  if (gameOver) return;

  var userInput = document.getElementById("guess-input").value;
  var guess = Number(userInput);

  if (userInput === "" || guess < 1 || guess > 10 || isNaN(guess)) {
    showMessage("⚠️ Please enter a number between 1 and 10.", "high");
    return;
  }

  currentAttempt++;

  var dot = document.getElementById("dot" + currentAttempt);
  dot.classList.add("used");

  if (guess === randomNumber) {
    dot.classList.remove("used");
    dot.classList.add("win");
    document.getElementById("game-emoji").textContent = "🎉";
    showMessage("🎉 Correct! The number was " + randomNumber + "! You got it in " + currentAttempt + " attempt(s)!", "win");
    endGame();
  } else if (guess > randomNumber) {
    document.getElementById("game-emoji").textContent = "📉";
    showMessage("📉 Too high! Try a lower number.", "high");
  } else {
    document.getElementById("game-emoji").textContent = "📈";
    showMessage("📈 Too low! Try a higher number.", "low");
  }

  document.getElementById("guess-input").value = "";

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
