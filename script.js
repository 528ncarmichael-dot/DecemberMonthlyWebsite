let playerName = prompt("What's your name?");

if (playerName === "" || playerName === null) {
    playerName = "Random Person That I Do Not Know";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;