let playerWins = 0;
let computerWins = 0;
let playerHealth = 100;
let computerHealth = 100;
let gameOver = false;
let playerTrainer = "brendan";

// Function that plays the game

function playRandomMove() {
    const moves = ["Aerial Ace", "Stone Edge", "Brick Break"];
    const move = moves[Math.floor(Math.random() * moves.length)];
    playRound(move);
}

function playRound(playerChoice) {

    if (gameOver) {
        return;
    }

    console.log("Player picked: " + playerChoice);

    // Choose computer move

    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "Aerial Ace";
    } else if (randomNumber === 1) {
        computerChoice = "Stone Edge";
    } else {
        computerChoice = "Brick Break";
    }

    console.log("Computer picked: " + computerChoice);

    // Change moves into types

    let playerType;
    let computerType;

    if (playerChoice === "Aerial Ace") {
        playerType = "Flying";
    } else if (playerChoice === "Stone Edge") {
        playerType = "Rock";
    } else {
        playerType = "Fighting";
    }

    if (computerChoice === "Aerial Ace") {
        computerType = "Flying";
    } else if (computerChoice === "Stone Edge") {
        computerType = "Rock";
    } else {
        computerType = "Fighting";
    }

    // Transform Ditto into Pokemon

    let playerPokemon;
    let computerPokemon;

    if (playerType === "Flying") {
        playerPokemon = "staraptor";
    } else if (playerType === "Rock") {
        playerPokemon = "onix";
    } else {
        playerPokemon = "hitmonchan";
    }

    computerPokemon = "garchomp";

    document.getElementById("playerImg").src =
        "images/" + playerPokemon + ".svg";

    document.getElementById("computerImg").src =
        "images/" + computerPokemon + ".svg";

    // Check winner

    if (playerType === computerType) {
        document.getElementById("roundResult").textContent =
            "Both Ditto used " + playerChoice + " and " + computerChoice + "! It's a tie!";
    } else if (
        (playerType === "Flying" && computerType === "Fighting") ||
        (playerType === "Rock" && computerType === "Flying") ||
        (playerType === "Fighting" && computerType === "Rock")
    ) {
        playerWins = playerWins + 1;
        computerHealth = computerHealth - 50;
        if (computerHealth < 0) {
            computerHealth = 0;
        }
        document.getElementById("roundResult").textContent =
            "Your Ditto transformed into " + playerPokemon +
            " and used " + playerChoice + "! You won!";
    } else {
        computerWins = computerWins + 1;
        playerHealth = playerHealth - 50;
        if (playerHealth < 0) {
            playerHealth = 0;
        }
        document.getElementById("roundResult").textContent =
            "Cynthia's Garchomp " +
            " used " + computerChoice + "! You lost!";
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
        finishBattle("YOU DEFEATED CYNTHIA!");
    } else if (computerWins === 2) {
        finishBattle("CYNTHIA DEFEATED YOU!");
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
    document.getElementById("moveCancel").hidden = false;
}

function closeFightMenu() {
    document.getElementById("mainMenu").hidden = false;
    document.getElementById("moveMenu").hidden = true;
    document.getElementById("moveCancel").hidden = true;
}

function showUnavailable(option) {
    document.getElementById("roundResult").textContent =
        option + " unavailable!";
}


function runAway() {
    document.getElementById("roundResult").textContent =
        "There is no running from fate...";
}

// End game

function finishBattle(message) {
    gameOver = true;
    document.getElementById("roundResult").textContent = message;
    document.getElementById("winMessage").textContent = message;
    document.getElementById("winBanner").classList.remove("d-none");
    document.getElementById("mainMenu").hidden = true;
    document.getElementById("moveMenu").hidden = true;
    document.getElementById("moveCancel").hidden = true;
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
    document.getElementById("playerImg").src =
        "images/ditto.svg";
    document.getElementById("computerImg").src =
        "images/garchomp.svg";
    document.getElementById("winBanner").classList.add("d-none");
    document.getElementById("mainMenu").hidden = false;
    document.getElementById("moveMenu").hidden = true;
    document.getElementById("moveCancel").hidden = true;
    document.getElementById("roundResult").textContent =
        "Cynthia wants to battle! What will you do?";
});

// POKEMON INTRO SCREEN

const introScreen = document.getElementById("introScreen");
const startGameBtn = document.getElementById("startGameBtn");
const playerNameInput = document.getElementById("playerNameInput");
const preBackgroundMusic = document.getElementById("preBackgroundMusic");
const backgroundMusic = document.getElementById("backgroundMusic");

startGameBtn.addEventListener("click", function() {
    preBackgroundMusic.pause();
    preBackgroundMusic.currentTime = 0;
    backgroundMusic.play().catch(function(error) {
        console.error("Background music could not be played:", error);
    });

    const playerName = playerNameInput.value.trim() ||
        "Random Person That I Do Not Know";
    playerTrainer = document.querySelector(
        'input[name="trainerChoice"]:checked'
    ).value;
    document.getElementById("greeting").textContent =
        "Welcome, " + playerName + "!";
    showTypeMatchup();
    document.getElementById("playerLabel").textContent = playerName;
    document.getElementById("playerTrainerImg").src =
        playerTrainer === "may"
            ? "images/femaletrainer.svg"
            : "images/maletrainer.svg";
    document.getElementById("computerTrainerImg").src =
        "images/cynthia.svg";
    document.getElementById("playerImg").src =
        "images/ditto.svg";
    document.getElementById("computerImg").src =
        "images/garchomp.svg";
    introScreen.classList.add("intro-hidden");
});

// POKEMON VIDEO INTRO

const videoIntro = document.getElementById("videoIntro");
const skipVideoBtn = document.getElementById("skipVideoBtn");
const openingVideo = document.getElementById("openingVideo");
const introMusic = document.getElementById("introMusic");
let videoIntroFinished = false;

function finishVideoIntro() {
    if (videoIntroFinished) {
        return;
    }

    videoIntroFinished = true;
    openingVideo.pause();
    introMusic.pause();
    introMusic.currentTime = 0;
    videoIntro.classList.add("video-hidden");
    preBackgroundMusic.play().catch(function(error) {
        console.error("Pre-background music could not be played:", error);
    });
}

function startIntroAudio() {
    if (videoIntroFinished) {
        return;
    }

    introMusic.currentTime = openingVideo.currentTime;
    introMusic.play().catch(function(error) {
        console.error("Intro music could not be played:", error);
    });
}

openingVideo.addEventListener("play", startIntroAudio);
openingVideo.addEventListener("timeupdate", function() {
    if (!introMusic.paused &&
        Math.abs(introMusic.currentTime - openingVideo.currentTime) > 0.25) {
        introMusic.currentTime = openingVideo.currentTime;
    }
});

document.addEventListener("pointerdown", function startIntroWithUserGesture() {
    openingVideo.play().catch(function(error) {
        console.error("Opening video could not be played:", error);
    });
    startIntroAudio();
    document.removeEventListener("pointerdown", startIntroWithUserGesture);
}, { once: true });

skipVideoBtn.addEventListener("click", function() {
    openingVideo.pause();
    finishVideoIntro();
});
openingVideo.addEventListener("ended", finishVideoIntro);
window.addEventListener("message", function(event) {
    if (event.origin === "https://www.youtube.com") {
        if (typeof event.data === "string" &&
            event.data.includes('"info":0')) {
            finishVideoIntro();
        }
    }
});

const typeMatchupOverlay = document.getElementById("typeMatchupOverlay");
function showTypeMatchup() {
    if (!typeMatchupOverlay) {
        return;
    }
    typeMatchupOverlay.classList.remove("is-dismissed");
    document.addEventListener("pointerdown", dismissTypeMatchup);
    document.addEventListener("keydown", dismissTypeMatchupOnKey);
}

function dismissTypeMatchup() {
    if (!typeMatchupOverlay || typeMatchupOverlay.classList.contains("is-dismissed")) {
        return;
    }
    typeMatchupOverlay.classList.add("is-dismissed");
    document.removeEventListener("pointerdown", dismissTypeMatchup);
    document.removeEventListener("keydown", dismissTypeMatchupOnKey);
}

function dismissTypeMatchupOnKey(event) {
    if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        dismissTypeMatchup();
    }
}

