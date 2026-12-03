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

// Turn Display 

function updateTurnDisplay() { // function to update players turn
    document.getElementById("turn").textContent = currentPlayer; // Id name turn to show the current players turn

}
updateTurnDisplay(); // Execute the function to update turn display

// event listeners for players

const squares = document.querySelectorAll(".game-square"); 

squares.forEach((square, index) => { // function to check for squares on board
    square.addEventListener("click", () => { // event listener for when a square is clicked
        if (board[index] !== "" || !gameActive) // checks if the game is active
            return;
        board[index] = currentPlayer; // Returns info from the current players click
        square.textContent = currentPlayer; // return the text conttent of current player

        checkScore(); // checks which players turn it is to return the result of the click
        currentPlayer = currentPlayer === "X" ? "O" : "X"; // checking to see if the players turn is X player or O player
        updateTurnDisplay();
    })
});

// function to check the win or a draw

function checkScore() { // Function to check score
    for (let combination of winCombinations) { // start of for loop on function
        const [a, b, c] = combination; // Const variable set combo for winning
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]){ // checks to see if cont a and c are equal
            gameActive = false;
            showMessage('${board[a]} has won!'); // display a messsage that the player has won
            updateScore(board[a]); // updates scorebaord for winning player
            return;
        }
    } if (!board.includes("")) { // if the game ends in a tie then this runs
        gameActive = false;
        showMessage("Match is a Draw!"); // displays this message that the game is a draw
    }
};

// Alert to display the winning message

function showMessage(message) {
    alert(message);
};

//function to update the score for the winning player

function updateScore(winner) { // updates the winner of the game
    if (winner === "X") { // statement for if player X wins the game
        scoreX++; // adds score to player X
        sessionStorage.setItem("scoreX", scoreX); // saves the score
        document.getElementById('scoreboard-x').textContent = scoreX; // updates the score on the scoreboard
    } else {
        scoreO++ // adds to O player score
        sessionStorage.setItem("scoreO", scoreO) 
            document.getElementById("scoreboard-o").textContent = scoreO;
        
        
    }
};

// function to reset game

document.getElementById("buton-play-again").addEventListener("click" , () => { // event listener for when the game resets
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true; // checks to see if the game is active
    squares.forEach(square => square.textContent = ""); // should reset the square back 
    updateTurnDisplay();
});