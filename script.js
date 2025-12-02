// LESSON 21: Number Guessing Game Project
// Combines: Math.random(), if/else, user input, variables

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("bestScore");
const gamesPlayedDisplay = document.getElementById("gamesPlayed");
const history = document.getElementById("history");
const showCodeBtn = document.getElementById("showCodeBtn");
const codeOutput = document.getElementById("codeOutput");

// Game state variables
let targetNumber;
let attempts;
let gameActive;
let gamesPlayed = 0;
let bestScore = null;
let guessHistory = [];

// Initialize new game
function startNewGame() {
    // Generate random number between 1 and 100
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameActive = true;
    guessHistory = [];

    console.log("New game started! Target:", targetNumber); // For debugging

    // Reset UI
    message.textContent = "Make your first guess!";
    message.className = "message";
    guessInput.value = "";
    guessInput.disabled = false;
    guessBtn.disabled = false;
    attemptsDisplay.textContent = "0";
    history.textContent = "";

    guessInput.focus();
}

// Handle guess submission
guessBtn.onclick = function () {
    if (!gameActive) {
        message.textContent = "Game over! Click 'New Game' to play again.";
        return;
    }

    const guess = Number(guessInput.value);

    // Validate input
    if (isNaN(guess) || guess < 1 || guess > 100) {
        message.textContent = "Please enter a number between 1 and 100!";
        message.className = "message";
        return;
    }

    // Increment attempts
    attempts++;
    attemptsDisplay.textContent = attempts;

    // Add to history
    guessHistory.push(guess);
    updateHistory();

    // Check guess
    if (guess === targetNumber) {
        // Correct!
        message.textContent = `🎉 Correct! You got it in ${attempts} attempts!`;
        message.className = "message correct";
        gameActive = false;
        guessInput.disabled = true;
        guessBtn.disabled = true;

        // Update stats
        gamesPlayed++;
        gamesPlayedDisplay.textContent = gamesPlayed;

        if (bestScore === null || attempts < bestScore) {
            bestScore = attempts;
            bestScoreDisplay.textContent = bestScore;
            message.textContent += " 🏆 New best score!";
        }

        console.log("Game won in", attempts, "attempts!");
    } else if (guess < targetNumber) {
        // Too low
        message.textContent = `📈 ${guess} is too LOW! Try higher...`;
        message.className = "message too-low";
        console.log("Guess", guess, "is too low");
    } else {
        // Too high
        message.textContent = `📉 ${guess} is too HIGH! Try lower...`;
        message.className = "message too-high";
        console.log("Guess", guess, "is too high");
    }

    guessInput.value = "";
    guessInput.focus();
};

// Update guess history display
function updateHistory() {
    if (guessHistory.length === 0) {
        history.textContent = "";
        return;
    }

    history.textContent = "Your guesses: " + guessHistory.join(", ");
}

// Allow Enter key to submit
guessInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        guessBtn.click();
    }
});

// Reset/new game button
resetBtn.onclick = function () {
    startNewGame();
};

// Show code logic
showCodeBtn.onclick = function () {
    if (codeOutput.style.display === "none") {
        let code = "GAME LOGIC BREAKDOWN:\n\n";
        code += "1. GENERATE RANDOM NUMBER:\n";
        code += "targetNumber = Math.floor(Math.random() * 100) + 1;\n";
        code += "// Math.random() gives 0-0.999...\n";
        code += "// Multiply by 100: 0-99.999...\n";
        code += "// Math.floor(): 0-99\n";
        code += "// Add 1: 1-100\n\n";

        code += "2. GET USER INPUT:\n";
        code += "const guess = Number(guessInput.value);\n\n";

        code += "3. VALIDATE INPUT:\n";
        code += "if (isNaN(guess) || guess < 1 || guess > 100) {\n";
        code += "    // Show error message\n";
        code += "}\n\n";

        code += "4. COMPARE GUESS TO TARGET:\n";
        code += "if (guess === targetNumber) {\n";
        code += "    // CORRECT - Win!\n";
        code += "} else if (guess < targetNumber) {\n";
        code += "    // TOO LOW - Give hint\n";
        code += "} else {\n";
        code += "    // TOO HIGH - Give hint\n";
        code += "}\n\n";

        code += "5. TRACK ATTEMPTS:\n";
        code += "attempts++; // Increment each guess\n\n";

        code += "6. UPDATE UI:\n";
        code += "message.textContent = 'Your message';\n";
        code +=
            "message.className = 'message correct'; // or too-high, too-low\n\n";

        code += "KEY CONCEPTS:\n";
        code += "✓ Math.random() for random numbers\n";
        code += "✓ if/else chains for logic\n";
        code += "✓ Variables for game state\n";
        code += "✓ User input validation\n";
        code += "✓ DOM manipulation for feedback";

        codeOutput.textContent = code;
        codeOutput.style.display = "block";
        showCodeBtn.textContent = "Hide Game Logic";
    } else {
        codeOutput.style.display = "none";
        showCodeBtn.textContent = "Show Game Logic";
    }
};

// Start first game when page loads
startNewGame();

console.log("Lesson 21: Number Guessing Game loaded!");
