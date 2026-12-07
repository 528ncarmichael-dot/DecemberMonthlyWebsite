let playerWins = 0;
let computerWins = 0;

let playerHealth = 100;
let computerHealth = 100;
let gameOver = false;

// Function that plays the game

function playRound(playerChoice) {

    if (gameOver) {
        return;
    }

    console.log("Player picked: " + playerChoice);

    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "Fire";
    } else if (randomNumber === 1) {
        computerChoice = "Water";
    } else {
        computerChoice = "Grass";
    }

    console.log("Computers choice: " + computerChoice);

    document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";

    // Check winner

    if (playerChoice === computerChoice) {
        document.getElementById("roundResult").textContent =
            "Both Pokemon used " + playerChoice + "! It's a tie!";
    } else if (
        (playerChoice === "Fire" && computerChoice === "Grass") ||
        (playerChoice === "Water" && computerChoice === "Fire") ||
        (playerChoice === "Grass" && computerChoice === "Water")
    ) {
        playerWins = playerWins + 1;
        computerHealth = computerHealth - 50;

        if (computerHealth < 0) {
            computerHealth = 0;
        }
        document.getElementById("roundResult").textContent =
            "Your " + playerChoice + " defeated the rival's " + computerChoice + "!";
    } else {
        computerWins = computerWins + 1;
        playerHealth = playerHealth - 50;
        if (playerHealth < 0) {
            playerHealth = 0;
        }
        document.getElementById("roundResult").textContent =
            "The rival's " + computerChoice + " defeated your " + playerChoice + "!";
    }

    // Update scores and health

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;
    document.getElementById("playerHP").style.width = playerHealth + "%";
    document.getElementById("computerHP").style.width = computerHealth + "%";
    document.getElementById("playerHPText").textContent = playerHealth + "%";
    document.getElementById("computerHPText").textContent = computerHealth + "%";

    // Check if someone won

    if (playerWins === 2) {
        finishBattle("YOU WIN!");
    } else if (computerWins === 2) {
        finishBattle("YOU LOSE!");
    } else {
        closeFightMenu();
    }
}

// Menus

function openFightMenu() {
    if (gameOver) {
        return;
    }
    document.getElementById("mainMenu").hidden = true;
    document.getElementById("moveMenu").hidden = false;
}

function closeFightMenu() {
    document.getElementById("mainMenu").hidden = false;
    document.getElementById("moveMenu").hidden = true;
}

function showUnavailable(option) {
    document.getElementById("roundResult").textContent = option + " unavailable!";
}

function runAway() {
    finishBattle("YOU RAN AWAY!");
}

// End game

function finishBattle(message) {
    gameOver = true;
    document.getElementById("roundResult").textContent = message;
    document.getElementById("winMessage").textContent = message;
    document.getElementById("winBanner").classList.remove("d-none");
    document.getElementById("mainMenu").hidden = true;
    document.getElementById("moveMenu").hidden = true;
}

// Reset game

document.getElementById("resetBtn").addEventListener("click", function() {
    playerWins = 0;
    computerWins = 0;
    playerHealth = 100;
    computerHealth = 100;
    gameOver = false;
    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("playerHP").style.width = "100%";
    document.getElementById("computerHP").style.width = "100%";
    document.getElementById("playerHPText").textContent = "100%";
    document.getElementById("computerHPText").textContent = "100%";
    document.getElementById("playerImg").src = "images/mystery.svg";
    document.getElementById("computerImg").src = "images/mystery.svg";
    document.getElementById("winBanner").classList.add("d-none");
    document.getElementById("mainMenu").hidden = false;
    document.getElementById("moveMenu").hidden = true;
    document.getElementById("roundResult").textContent =
        "A rival trainer wants to battle! What will you do?";
});

// POKEMON INTRO SCREEN

const introScreen = document.getElementById("introScreen");
const startGameBtn = document.getElementById("startGameBtn");
const playerNameInput = document.getElementById("playerNameInput");

startGameBtn.addEventListener("click", function() {

    const playerName = playerNameInput.value.trim() || "Random Person That I Do Not Know";

    document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
    document.getElementById("playerLabel").textContent = playerName;

    introScreen.classList.add("intro-hidden");

});

// POKEMON VIDEO INTRO

const videoIntro = document.getElementById("videoIntro");
const skipVideoBtn = document.getElementById("skipVideoBtn");

function finishVideoIntro() {
    videoIntro.classList.add("video-hidden");
}

skipVideoBtn.addEventListener("click", finishVideoIntro);
const openingVideo = document.getElementById("openingVideo");
window.addEventListener("message", function(event) {
    if (event.origin === "https://www.youtube.com") {
        if (typeof event.data === "string" &&
            event.data.includes('"info":0')) {
            finishVideoIntro();
        }
    }
});