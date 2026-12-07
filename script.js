let playerWins = 0;
let computerWins = 0;
let playerHealth = 100;
let computerHealth = 100;
let gameOver = false;
let playerTrainer = "brendan";

// Function that plays the game

function playRound(playerChoice) {

    if (gameOver) {
        return;
    }

    console.log("Player picked: " + playerChoice);

    // Choose computer move

    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "Razor Leaf";
    } else if (randomNumber === 1) {
        computerChoice = "Flamethrower";
    } else {
        computerChoice = "Water Gun";
    }

    console.log("Computer picked: " + computerChoice);

    // Change moves into types

    let playerType;
    let computerType;

    if (playerChoice === "Razor Leaf") {
        playerType = "Grass";
    } else if (playerChoice === "Flamethrower") {
        playerType = "Fire";
    } else {
        playerType = "Water";
    }

    if (computerChoice === "Razor Leaf") {
        computerType = "Grass";
    } else if (computerChoice === "Flamethrower") {
        computerType = "Fire";
    } else {
        computerType = "Water";
    }

    // Transform Ditto into Pokemon

    let playerPokemon;
    let computerPokemon;

    if (playerType === "Grass") {
        playerPokemon = "venusaur";
    } else if (playerType === "Fire") {
        playerPokemon = "charizard";
    } else {
        playerPokemon = "blastoise";
    }

    if (computerType === "Grass") {
        computerPokemon = "venusaur";
    } else if (computerType === "Fire") {
        computerPokemon = "charizard";
    } else {
        computerPokemon = "blastoise";
    }

    document.getElementById("playerImg").src =
        "https://play.pokemonshowdown.com/sprites/ani-back/" + playerPokemon + ".gif";

    document.getElementById("computerImg").src =
        "https://play.pokemonshowdown.com/sprites/ani/" + computerPokemon + ".gif";

    // Check winner

    if (playerType === computerType) {
        document.getElementById("roundResult").textContent =
            "Both Ditto used " + playerChoice + " and " + computerChoice + "! It's a tie!";
    } else if (
        (playerType === "Fire" && computerType === "Grass") ||
        (playerType === "Water" && computerType === "Fire") ||
        (playerType === "Grass" && computerType === "Water")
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
            "Cynthia's Ditto transformed into " + computerPokemon +
            " and used " + computerChoice + "! You lost!";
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
}

function closeFightMenu() {
    document.getElementById("mainMenu").hidden = false;
    document.getElementById("moveMenu").hidden = true;
}

function showUnavailable(option) {
    document.getElementById("roundResult").textContent =
        option + " unavailable!";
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
    document.getElementById("playerImg").src =
        "https://play.pokemonshowdown.com/sprites/ani-back/ditto.gif";
    document.getElementById("computerImg").src =
        "https://play.pokemonshowdown.com/sprites/ani/ditto.gif";
    document.getElementById("winBanner").classList.add("d-none");
    document.getElementById("mainMenu").hidden = false;
    document.getElementById("moveMenu").hidden = true;
    document.getElementById("roundResult").textContent =
        "Cynthia wants to battle! What will you do?";
});

// POKEMON INTRO SCREEN

const introScreen = document.getElementById("introScreen");
const startGameBtn = document.getElementById("startGameBtn");
const playerNameInput = document.getElementById("playerNameInput");

startGameBtn.addEventListener("click", function() {
    const playerName = playerNameInput.value.trim() ||
        "Random Person That I Do Not Know";
    playerTrainer = document.querySelector(
        'input[name="trainerChoice"]:checked'
    ).value;
    document.getElementById("greeting").textContent =
        "Welcome, " + playerName + "!";
    document.getElementById("playerLabel").textContent = playerName;
    document.getElementById("playerTrainerImg").src =
        "https://play.pokemonshowdown.com/sprites/trainers/" +
        playerTrainer + ".png";
    document.getElementById("computerTrainerImg").src =
        "https://play.pokemonshowdown.com/sprites/trainers/cynthia.png";
    document.getElementById("playerImg").src =
        "https://play.pokemonshowdown.com/sprites/ani-back/ditto.gif";
    document.getElementById("computerImg").src =
        "https://play.pokemonshowdown.com/sprites/ani/ditto.gif";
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