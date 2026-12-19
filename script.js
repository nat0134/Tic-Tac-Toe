/**

 */

function createElements() {
    const boardContainer = document.querySelector("#board-container");
    const btnContainer = document.querySelector("#btn-container");

    const playerBtn = document.createElement("button");
    playerBtn.textContent = "Enter Player";
    const startBtn = document.createElement("button");
    startBtn.textContent = "Start Game";
    const restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Game";
    const p1Name = document.createElement("div");
    const p2Name = document.createElement("div");
    const tie = document.createElement("div");
    const win = document.createElement("div");
    const p1Score = document.createElement("div");
    const p2Score = document.createElement("div");

    btnContainer.appendChild(playerBtn);
    btnContainer.appendChild(startBtn);
    btnContainer.appendChild(restartBtn);
    document.body.appendChild(btnContainer);
    document.body.appendChild(boardContainer);

    return {
        boardContainer,
        btnContainer,
        playerBtn,
        startBtn,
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

    const init = () => {
        elements.playerBtn.addEventListener("click", getName); 
    }

    return { players, getName, init};
}

function winCheck(cells, x) {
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
    } else {
        win = false;
    }
        
    return win;
}

const board = gameBoard.createBoard();
const playerInfo = createPlayers();

const gameControl = {
    board: board.boardArray,
    cells: board.cells,
    player1: playerInfo.players[0],
    player2: playerInfo.players[1],

    turn: playerInfo.players[0],
    winner: null,
    gameOver: false,
    prevWin: null,
    full: false,
    gameInProgress: false,

    startGame() {
        elements.startBtn.addEventListener("click", () => {
            if (this.gameInProgress) {
                return;
            }

            elements.p1Name.classList.add("p1Name");
            elements.p1Name.textContent = `${this.player1.name}`;
            elements.boardContainer.appendChild(elements.p1Name);
            elements.p1Score.classList.add("p1Score");
            elements.p1Score.textContent = `${this.player1.score}`;
            elements.boardContainer.appendChild(elements.p1Score);

            elements.p1Name.classList.add("p2Name");
            elements.p2Name.textContent = `${this.player2.name}`;
            elements.boardContainer.appendChild(elements.p2Name);
            elements.p2Score.classList.add("p2Score");
            elements.p2Score.textContent = `${this.player2.score}`;
            elements.boardContainer.appendChild(elements.p2Score);
            
            elements.p1Name.style.color = "blue";
            this.gameOver = false;
        });
    },

    resetGame() {
        elements.restartBtn.addEventListener("click", () => {
            this.cells.forEach(cell => {
                cell.textContent = "";
                const row = Number(cell.dataset.row);
                const col = Number(cell.dataset.column);
                this.board[row][col] = "";
            });

            this.winner = null;
            this.gameOver = false;
            this.full = false;
            elements.win.textContent = "";
            elements.tie.textContent = "";

            if (this.prevWin === null) {
                this.turn = this.player1;
                elements.p1Name.style.color = "blue";
                elements.p2Name.style.color = "black";
            } else {
                this.turn = this.prevWin;
                if (this.turn === this.player1) {
                    elements.p1Name.style.color = "blue";
                    elements.p2Name.style.color = "black";
                } else {
                    elements.p2Name.style.color = "blue";
                    elements.p1Name.style.color = "black";
                }
            }
        });
    },

    playGame() {
        this.cells.forEach(cell => {
            cell.addEventListener("click", (e) => {
                const row = Number(e.currentTarget.dataset.row);
                const col = Number(e.currentTarget.dataset.column);

                if (cell.textContent === "" && this.gameOver === false) {
                    this.gameInProgress = true;
                    if (this.turn === this.player1) {
                        cell.textContent = `${this.player1.marker}`;
                        this.board[row][col] = this.player1.marker;
                        if (winCheck(this.board, this.player1.marker, )) {
                            this.winner = this.player1;
                            this.player1.score++;
                            this.prevWin = this.player1;
                            this.gameOver = true;
                        } else {
                            this.turn = this.player2;
                            elements.p1Name.style.color = "black";
                            elements.p2Name.style.color = "blue";
                        }
                    } else if (this.turn === this.player2) {
                        cell.textContent = `${this.player2.marker}`;
                        this.board[row][col] = this.player2.marker;
                        if (winCheck(this.board, this.player2.marker)) {
                            this.winner = this.player2;
                            this.player2.score++;
                            this.prevWin = this.player2;
                            this.gameOver = true;
                        } else {
                            this.turn = this.player1;
                            elements.p2Name.style.color = "black";
                            elements.p1Name.style.color = "blue";
                        }
                    }
                    this.full = this.board.every(x => x.every(y => y !== ""));
    
                    if (this.full && this.winner === null) {
                        elements.tie.textContent = "It's a tie!"
                        elements.btnContainer.appendChild(elements.tie);
                        elements.p1Score.classList.add("p1Score");
                        elements.p1Score.textContent = `${this.player1.score}`;
                        elements.boardContainer.appendChild(elements.p1Score);
                        elements.p2Score.classList.add("p2Score");
                        elements.p2Score.textContent = `${this.player2.score}`;
                        elements.boardContainer.appendChild(elements.p2Score);
                        this.gameOver = true;
                    } else if (this.winner !== null) {
                        elements.win.textContent = `${this.winner.name} wins!`;
                        elements.btnContainer.appendChild(elements.win);
                        elements.p1Score.classList.add("p1Score");
                        elements.p1Score.textContent = `${this.player1.score}`;
                        elements.boardContainer.appendChild(elements.p1Score);
                        elements.p2Score.classList.add("p2Score");
                        elements.p2Score.textContent = `${this.player2.score}`;
                        elements.boardContainer.appendChild(elements.p2Score);
                    } 
                }
            });
        });
    }
}

playerInfo.init();
gameControl.startGame();
gameControl.resetGame();
gameControl.playGame();