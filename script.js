const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const randomDisplay = document.getElementById("randomDisplay");

submitBtn.addEventListener("click", function () {

  const playerGuess = parseInt(guessInput.value, 10);

  if (isNaN(playerGuess) || playerGuess < 1 || playerGuess > 10) {
    message.textContent = "⚠️ Please enter a valid number between 1 and 10.";
    message.className = "feedback lose";
    randomDisplay.textContent = "";
    return;
  }

  const randomNumber = Math.floor(Math.random() * 10) + 1;

  if (playerGuess === randomNumber) {
    message.textContent = "🐠 Splash! You matched the number and won!";
    message.className = "feedback win";
  } else {
    message.textContent = "🫧 Not quite! The fish swam away. Try again!";
    message.className = "feedback lose";
  }

  randomDisplay.textContent = `Your guess: ${playerGuess} | Secret number: ${randomNumber}`;
});
