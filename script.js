/**

 */

function createElements() {
    const boardContainer = document.querySelector("#board-container");
    const btnContainer = document.querySelector("#btn-container");

    const playerBtn = document.querySelector(".player-btn");
    const startBtn = document.querySelector(".start-btn");
    const restartBtn = document.querySelector(".reset-btn");
    const newBtn = document.querySelector(".new-btn");

    const p1Name = document.createElement("div");
    const p2Name = document.createElement("div");
    const tie = document.createElement("div");
    const win = document.createElement("div");
    const p1Score = document.createElement("div");
    const p2Score = document.createElement("div");

    btnContainer.appendChild(playerBtn);
    btnContainer.appendChild(startBtn);
    btnContainer.appendChild(restartBtn);
    btnContainer.appendChild(newBtn);

    document.body.appendChild(btnContainer);
    document.body.appendChild(boardContainer);
    

    return {
        boardContainer,
        btnContainer,
        playerBtn,
        startBtn,
        newBtn,
        restartBtn,
        p1Name,
        p2Name,
        tie,
        win,
        p1Score,
        p2Score
    };
}

const elements = createElements();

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

function createPlayers() {
    const players = [
        { name: "", marker: "X", score: 0 },
        { name: "", marker: "O", score: 0 }
    ];

    let count = 0;
    const getName = () => {
        if (count < players.length) {
            players[count].name = prompt("Your name");
            count++;
        } 
    };

    const resetPlayers = () => {
        count = 0;
        players[0].name = "";
        players[1].name = "";
        players[0].score = 0;
        players[1].score = 0;
    };

    const init = () => {
        elements.playerBtn.addEventListener("click", getName); 
    };

    return { players, resetPlayers, getName, init};
}

const tttBoard = gameBoard.createBoard();
const playerInfo = createPlayers();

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

    const displayPlayers = () => {
        elements.p1Name.classList.add("p1Name");
        elements.p1Name.textContent = player1.name;
        elements.boardContainer.appendChild(elements.p1Name);

        elements.p2Name.classList.add("p2Name");
        elements.p2Name.textContent = player2.name;
        elements.boardContainer.appendChild(elements.p2Name);
    };

    const displayScores = () => {
        elements.p1Score.classList.add("p1Score");
        elements.p1Score.textContent = player1.score;
        elements.boardContainer.appendChild(elements.p1Score);

        elements.p2Score.classList.add("p2Score");
        elements.p2Score.textContent = player2.score;
        elements.boardContainer.appendChild(elements.p2Score);
    };

    const startGame = () => {
        elements.startBtn.addEventListener("click", () => {
            if (gameInProgress) {
                return;
            }

            displayPlayers();
            displayScores();
            elements.p1Name.style.color = "blue";
        });
    };

    const newGame = () => {
        elements.newBtn.addEventListener("click", () => {
            cells.forEach(cell => {
                cell.textContent = "";
                const row = Number(cell.dataset.row);
                const col = Number(cell.dataset.column);
                board[row][col] = "";
            });

            elements.win.textContent = "";
            elements.tie.textContent = "";
            elements.p1Name.textContent = "";
            elements.p2Name.textContent = "";
            elements.p1Score.textContent = "";
            elements.p2Score.textContent = "";
            playerInfo.resetPlayers();

            turn = playerInfo.players[0];
            prevWin = null;
            gameInProgress = false;
            winner = null;
            gameOver = false;
            full = false;
        });
    };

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

    const playGame = () => {
        cells.forEach(cell => {
            cell.addEventListener("click", (e) => {
                const row = Number(e.currentTarget.dataset.row);
                const col = Number(e.currentTarget.dataset.column);

                if (cell.textContent === "" && gameOver === false) {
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
                        elements.tie.textContent = "It's a tie!"
                        elements.btnContainer.appendChild(elements.tie);
                        displayScores();
                        gameOver = true;
                    } else if (winner !== null) {
                        elements.win.textContent = `${winner.name} wins!`;
                        elements.btnContainer.appendChild(elements.win);
                        displayScores();
                        gameOver = true;
                    } 
                }
            });
        });
    };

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