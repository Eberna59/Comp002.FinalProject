// Handling Variables

const startingBoard = ["", "", "", "", "", "", "", "", ""]; // Sets a variable for the board
let board = startingBoard.slice(); // sets variable for the board to be a copy of starting board
let currentPlayer = "X"; // Sets a variable for the player X
let gameActive = true; // Sets a variable for the game to be active

// Handling win conditions

const winCombinations = [ // variables for winning conditions
    [0,1,2], [3,4,5], [6,7,8], // targets rows in game
    [0,3,6], [1,4,7], [2,5,8], // targets columns in game
    [0,4,8], [2,4,6], // targets diagonals in game
];

// Handling session storage for scores

let scoreX = Number(sessionStorage.getItem("scoreX")) || 0; // sets variable for player X score

let scoreO = Number(sessionStorage.getItem("scoreO")) || 0; // sets variable for player O score

document.getElementById("scoreboard-x").textContent = scoreX; // sets the text content for player X score

document.getElementById("scoreboard-o").textContent = scoreO; // sets the text content for player O score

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

        const outcome = checkGameOutcome(); // checks which players turn it is to return the result of the game

        if (outcome !== null) { // checks to see if the outcome is not equal to null
            endGame(outcome); 
            
        }
        
        if (gameActive) { // if the outcome is not null then the game ends
            currentPlayer = currentPlayer === "X" ? "O" : "X"; // checking to see if the players turn is X player or O player
            updateTurnDisplay();
        }
    })
});

// function to check the win or a draw

function checkGameOutcome() { // function to check the outcome of the game
    for (const combination of winCombinations) { // checks the winning combinations
        const [a, b, c] = combination; // sets the winning combinations to a, b, c

        if (board[a] !=="" && board[a] === board[b] && board[b] === board[c]) { // checks to see if the winning combinations are equal to each other
            return board[a]; // returns the winning player
        }
    }

    if (!board.includes("")) { // checks to see if the board is full
        return "draw"; // returns a draw if the board is full
    }

    return null; // returns null if the game is still active
}

    function endGame(outcome) { // function to end the game
        if (!gameActive) { // checks to see if the game is active
            return;
        }

        gameActive = false; // sets the game to be inactive

        if (outcome === "draw") { // checks to see if the outcome is a draw
            showMessage("It's a draw!"); // displays the message for a draw
        } else { // if the outcome is not a draw then it will display the winning player
            updateScore(outcome); // updates the score for the winning player
            showMessage('${outcome} wins!'); // displays the message for the winning player
        }
    }

// Alert to display the winning message

function showMessage(message) {
    alert(message);
};

//function to update the score for the winning player

function updateScore(winner) { 
    let score;

    if (winner === "X") {
        scoreX++;
        score = scoreX;

    }else {
        scoreO++;
        score = scoreO;
    }

    sessionStorage.setItem('score${winner}', score);

    document.getElementById('scoreboard-${winner.toLowerCase()}').textContent = score;
}

// function to reset game

document.getElementById("button-play-again").addEventListener("click" , () => { // event listener for when the game resets
    board = startingBoard.slice();
    currentPlayer = "X";
    gameActive = true; // checks to see if the game is active
    squares.forEach(square => square.textContent = ""); // should reset the square back 
    updateTurnDisplay();
});