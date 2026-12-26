/**
 * Tic-Tac-Toe game playable in a web browser.
 *
 * Allows two players to play against each other, tracks scores,
 * and detects winning and tie conditions.
 *
 * Written by: Natalia Lee
 * Date: 26/12/2026
 */

/**
 * Queries existing DOM elements and creates the elements needed
 * for the Tic-Tac-Toe game.
 *
 * @returns {Object} An object containing the DOM elements.
 */
function createElements() {
    const boardContainer = document.querySelector("#board-container");
    const btnContainer = document.querySelector("#btn-container");

    const playerBtn = document.querySelector(".player-btn");
    const startBtn = document.querySelector(".start-btn");
    const restartBtn = document.querySelector(".reset-btn");
    const newBtn = document.querySelector(".new-btn");

    const result = document.createElement("table");
    const resultRow1 = document.createElement("tr");
    const resultRow2 = document.createElement("tr");

    const p1Name = document.createElement("th");
    const p2Name = document.createElement("th");
    const p1Score = document.createElement("td");
    const p2Score = document.createElement("td");

    const tie = document.createElement("div");
    const win = document.createElement("div");
    
    const inputContainer = document.createElement("div");
    inputContainer.classList.add("input");
    const inputName = document.createElement("input");
    
    btnContainer.appendChild(playerBtn);
    btnContainer.appendChild(startBtn);
    btnContainer.appendChild(restartBtn);
    btnContainer.appendChild(newBtn);
    result.appendChild(resultRow1);
    result.appendChild(resultRow2);
    resultRow1.appendChild(p1Name);
    resultRow1.appendChild(p2Name);
    resultRow2.appendChild(p1Score);
    resultRow2.appendChild(p2Score);
    
    document.body.appendChild(btnContainer);
    document.body.appendChild(inputContainer);
    document.body.appendChild(boardContainer);
    document.body.appendChild(result);

    inputContainer.hidden = true;
    
    return {
        boardContainer,
        btnContainer,
        inputContainer,
        playerBtn,
        startBtn,
        newBtn,
        restartBtn,
        p1Name,
        p2Name,
        tie,
        win,
        p1Score,
        p2Score,
        inputName
    };
}

const elements = createElements();

/**
 * Creates the game board using an object literal.
 * Stores the board state and DOM cells in separate arrays.
 * 
 * @returns {{boardArray: Array, cells: HTMLElement[]}} 
 * An object containing the game board and DOM cells. 
 */
const gameBoard = {
    boardArray: [],
    cells: [],
    createBoard: function() {
        for (let i = 0; i < 3; i++) {
            this.boardArray[i] = [];
            for (let j = 0; j < 3; j++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");
                elements.boardContainer.appendChild(cell);
                cell.dataset.row = i;
                cell.dataset.column = j;
                this.cells.push(cell);
                this.boardArray[i][j] = "";
            } 
        }
        return { 
            boardArray: this.boardArray, 
            cells: this.cells
        };
    }
};

/**
 * Creates the players using a factory function.
 * Stores player properties in an array and provides methods to:
 * display players and scores, get and handle player names,
 * reset player data when a new game starts, and initialise event listeners.
 *
 * @returns {{
 *   players: Array<{name: string, marker: string, score: number}>,
 *   displayPlayers: Function,
 *   displayScores: Function,
 *   resetPlayers: Function,
 *   getName: Function,
 *   init: Function
 * }}
 * An object containing player information and management methods.
 */
function createPlayers() {
    const players = [
        { name: "", marker: "X", score: 0 },
        { name: "", marker: "O", score: 0 }
    ];

    const displayPlayers = () => {
        elements.p1Name.textContent = players[0].name;
        elements.p2Name.textContent = players[1].name;
    };

    const displayScores = () => {
        elements.p1Score.textContent = players[0].score;
        elements.p2Score.textContent = players[1].score;
    };

    let count = 0;
    const handleName = (event) => {
        if (count < players.length) {
            if (elements.inputName.value !== "" && event.key === "Enter") {
                players[count].name = elements.inputName.value;
                elements.inputName.value = "";
                count++;
            }

            if (count == 1) {
                elements.inputName.placeholder = "Enter player 2 name";
            }

            if (count === players.length) {
                elements.inputContainer.hidden = true;
                displayPlayers();
                displayScores();
            }
        };
    }

    elements.inputName.addEventListener("keydown", handleName);
    
    const getName = () => {
        elements.inputContainer.appendChild(elements.inputName);
        elements.inputContainer.hidden = false;
        elements.inputName.hidden = false;
        elements.inputName.focus();
        elements.inputName.type = "text";
        elements.inputName.placeholder = "Enter player 1 name";
    } 
    
    const resetPlayers = () => {
        count = 0;
        players[0].name = "";
        players[1].name = "";
        players[0].score = 0;
        players[1].score = 0;
        elements.inputName.value = "";
        getName();
    };

    const init = () => {
        elements.playerBtn.addEventListener("click", getName); 
    };

    return { 
        players, 
        displayPlayers, 
        displayScores,
        resetPlayers, 
        getName, 
        init 
    };
}

const tttBoard = gameBoard.createBoard();
const playerInfo = createPlayers();

/**
 * Creates and manages the Tic-Tac-Toe game using an IIFE.
 *
 * Manages game state, player turns, winning conditions, ties, 
 * and game progression.
 * Provides methods to start a new game, restart the current game, check for 
 * a winner,
 * update player scores, and handle player moves.
 *
 * Uses the game board and player information from tttBoard and playerInfo.
 *
 * @returns {{init: Function}}
 * An object exposing the init method to initialise game event listeners.
 */
const gameControl = (() => {
    const board = tttBoard.boardArray;
    const cells = tttBoard.cells;
    const player1 = playerInfo.players[0];
    const player2 = playerInfo.players[1];

    let turn = playerInfo.players[0];
    let winner = null;
    let gameOver = false;
    let prevWin = null;
    let full = false;
    let gameInProgress = false;
    let gameStart = false;

    /**
     * Registers the event listener to start the game.
     * Sets the initial player turn when the game starts.
     */
    const startGame = () => {
        elements.startBtn.addEventListener("click", () => {
            if (gameInProgress) {
                return;
            }
            gameStart = true;
            elements.p1Name.style.color = "blue";
        });
    };

    /**
     * Starts a new game by clearing the board, resetting player data,
     * and restoring the initial game state.
     */
    const newGame = () => {
        elements.newBtn.addEventListener("click", (e) => {
            cells.forEach(cell => {
                cell.textContent = "";
                const row = Number(cell.dataset.row);
                const col = Number(cell.dataset.column);
                board[row][col] = "";
            });

            elements.win.textContent = "";
            elements.tie.textContent = "";
            playerInfo.resetPlayers();

            turn = playerInfo.players[0];
            prevWin = null;
            gameInProgress = false;
            winner = null;
            gameOver = false;
            full = false;
        });
    };

    /**
     * Restarts the current round by clearing the board while preserving
     * player names, scores, and the previous winner.
     */
    const resetGame = () => {
        elements.restartBtn.addEventListener("click", () => {
            cells.forEach(cell => {
                cell.textContent = "";
                const row = Number(cell.dataset.row);
                const col = Number(cell.dataset.column);
                board[row][col] = "";
            });

            winner = null;
            gameOver = false;
            gameInProgress = false;
            full = false;
            elements.win.textContent = "";
            elements.tie.textContent = "";

            if (prevWin === null) {
                turn = player1;
                elements.p1Name.style.color = "blue";
                elements.p2Name.style.color = "black";
            } else {
                turn = prevWin;
                if (turn === player1) {
                    elements.p1Name.style.color = "blue";
                    elements.p2Name.style.color = "black";
                } else {
                    elements.p2Name.style.color = "blue";
                    elements.p1Name.style.color = "black";
                }
            }
        });
    };

    /**
     * Checks whether a player has completed a winning combination.
     *
     * @param {Array} cells - The current game board.
     * @param {string} x - The player's marker (X or O).
     * @returns {boolean} True if the player has won; otherwise false.
     */
    const winCheck = (cells, x) => {
        let win = false;
        
        if ((cells[0][0] === x && cells[0][1] === x && cells[0][2] === x) ||
            (cells[1][0] === x && cells[1][1] === x && cells[1][2] === x) ||
            (cells[2][0] === x && cells[2][1] === x && cells[2][2] === x) ||
            (cells[0][0] === x && cells[1][0] === x && cells[2][0] === x) ||
            (cells[0][1] === x && cells[1][1] === x && cells[2][1] === x) ||
            (cells[0][2] === x && cells[1][2] === x && cells[2][2] === x) ||
            (cells[0][0] === x && cells[1][1] === x && cells[2][2] === x) ||
            (cells[2][0] === x && cells[1][1] === x && cells[0][2] === x)) {
            win = true;
        } 
            
        return win;
    };

    /**
     * Determines whether a player has won and updates the game state.
     * If there is no winner, switches to the next player's turn.
     *
     * @param {Array} winBoard - The current game board.
     * @param {string} winMarker - The marker being checked.
     * @param {Object} winPlayer - The player being checked for a win.
     * @param {Object} nextPlayer - The player who takes the next turn.
     * @param {HTMLElement} winName - The winning player's name element.
     * @param {HTMLElement} nextName - The next player's name element.
     */
    const haveWinner = (winBoard, winMarker, winPlayer, 
                        nextPlayer, winName, nextName) => {
        if (winCheck(winBoard, winMarker)) {
            winner = winPlayer;
            winPlayer.score++;
            prevWin = winPlayer;
            gameOver = true;
        } else {
            turn = nextPlayer;
            winName.style.color = "black";
            nextName.style.color = "blue";
        }
    };

    /**
     * Registers click event listeners for each board cell.
     * Handles player moves, checks for winning combinations and ties,
     * and updates the scoreboard and game messages.
     */
    const playGame = () => {
        cells.forEach(cell => {
            cell.addEventListener("click", (e) => {
                const row = Number(e.currentTarget.dataset.row);
                const col = Number(e.currentTarget.dataset.column);

                if (cell.textContent === "" && gameOver === false && gameStart === true &&
                    (player1.name !== "" && player2.name !== "")) {
                    gameInProgress = true;
                    if (turn === player1) {
                        cell.textContent = player1.marker;
                        board[row][col] = player1.marker;
                        haveWinner(board, player1.marker, player1, player2, 
                                   elements.p1Name, elements.p2Name);
                    } else if (turn === player2) {
                        cell.textContent = player2.marker;
                        board[row][col] = player2.marker;
                        haveWinner(board, player2.marker, player2, player1, 
                                   elements.p2Name, elements.p1Name);
                    }
                    full = board.every(x => x.every(y => y !== ""));
    
                    if (full && winner === null) {
                        elements.inputContainer.hidden = false;
                        elements.inputName.hidden = true;
                        elements.tie.textContent = "It's a tie!";
                        elements.tie.style.font = "bold 25px Arial";
                        elements.inputContainer.appendChild(elements.tie);
                        playerInfo.displayScores();
                    } else if (winner !== null) {
                        elements.inputContainer.hidden = false;
                        elements.inputName.hidden = true;
                        elements.win.textContent = `${winner.name} wins!`;
                        elements.win.style.font = "bold 25px Arial";
                        elements.inputContainer.appendChild(elements.win);
                        playerInfo.displayScores();
                    } 
                }
            });
        });
    };

    /**
     * Initialises the game by registering all required event listeners.
     */
    const init = () => {
        playerInfo.init();
        startGame();
        newGame();
        resetGame();
        playGame();
    };

    return { init };
})();

gameControl.init();