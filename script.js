let playerName = prompt("What's your name?");

if (playerName === "" || playerName === null) {
    playerName = "Random Person That I Do Not Know";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

let playerWins = 0;
let computerWins = 0;

//Function that plays the game
function playRound(playerChoice) {
    console.log("Player picked: " + playerChoice);
}