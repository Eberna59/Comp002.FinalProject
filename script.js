// Handling Variables

let board = ["", "", "", "", "", "", "", "", ""]; // Sets a variable for the board
let currentPlayer = "X"; // Sets a variable for the player X
let gameActive = true; // Sets a variable for the game to be active

// Handling win conditions

const winCombinations = [ // variables for winning conditions
    [0,1,2], [3,4,5], [6,7,8], // targets rows in game
    [0,3,6], [1,4,7], [2,5,8], // targets columns in game
    [0,4,8], [2,4,6], // targets diagonals in game
];

// Handling session storage for scores

let scoreX = Number(sessionStorage.getItem("scoreX")) || 0; // Sets score to 0 for X

let scoreO = Number(sessionStorage.getItem("scoreO")) || 0; // Sets score to 0 for O

document.getElementById("scoreboard-x").textContent = scoreX;

document.getElementById("scoreboard-o").textContent = scoreO;