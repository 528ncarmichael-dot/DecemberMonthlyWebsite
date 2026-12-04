let playerWins = 0;
let computerWins = 0;

//Function that plays the game
function playRound(playerChoice) {
    console.log("Player picked: " + playerChoice);
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "rock";
    } else if (randomNumber === 1) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    console.log("Computers choice: " + computerChoice)

    document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";
}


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

// Skip the anime opening
skipVideoBtn.addEventListener("click", finishVideoIntro);

// Detect when the YouTube video finishes
const openingVideo = document.getElementById("openingVideo");

window.addEventListener("message", function(event) {
    if (event.origin === "https://www.youtube.com") {
        if (typeof event.data === "string" &&
            event.data.includes('"info":0')) {
            finishVideoIntro();
        }
    }
});
