/**

 */

const boardContainer = document.querySelector("#board-container");
const btnContainer = document.querySelector("#btn-container");

const playerBtn = document.createElement("button");
playerBtn.textContent = "Enter Player";
const startBtn = document.createElement("button");
startBtn.textContent = "Start Game";
const restartBtn = document.createElement("button");
restartBtn.textContent = "Restart Game";

btnContainer.appendChild(playerBtn);
btnContainer.appendChild(startBtn);
btnContainer.appendChild(restartBtn);
document.body.appendChild(btnContainer);
document.body.appendChild(boardContainer);



function gameBoard() {
    const boardArray = [];
    const cells = [];

    for (let i = 0; i < 3; i++) {
        boardArray[i] = [];
        for (let j = 0; j < 3; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            boardContainer.appendChild(cell);
            cell.dataset.row = i;
            cell.dataset.column = j;
            cells.push(cell);
            boardArray[i][j] = "";
        } 
    }
    return { boardArray, cells };
}

function players(name, marker, score) {
    const player = { name, marker, score };
    playerBtn.addEventListener("click", () => {
        player.name = prompt("Your name");
    });

    return player;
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

function gameControl() {
    let board = gameBoard();
    let cells = board.cells;

    let player1 = players();
    player1.marker = "X";
    player1.score = 0;
    
    let player2 = players();
    player2.marker = "O";
    player2.score = 0;

    let turn = player1;
    let winner = null;
    let gameOver = false;
    let prevWin = null;
    let full = false;

    const p1Name = document.createElement("div");
    boardContainer.appendChild(p1Name);
    const p2Name = document.createElement("div");
    boardContainer.appendChild(p2Name);

    startBtn.addEventListener("click", () => {
        p1Name.classList.add("p1Name");
        p1Name.textContent = `${player1.name}`;
        
        p2Name.classList.add("p2Name");
        p2Name.textContent = `${player2.name}`;
        
        p1Name.style.color = "blue";
        gameOver = false;
        playGame();
    });

    restartBtn.addEventListener("click", () => {
        cells.forEach(cell => {
            cell.textContent = "";
            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.column);
            board.boardArray[row][col] = "";
        });

        winner = null;
        gameOver = false;
        full = false;
        win.textContent = "";
        tie.textContent = "";

        if (prevWin === null) {
            turn = player1;
        } else {
            turn = prevWin;
        }
        playGame();
    });

    const tie = document.createElement("div");
    btnContainer.appendChild(tie);
    const win = document.createElement("div");
    btnContainer.appendChild(win);
    const p1Score = document.createElement("div");
    boardContainer.appendChild(p1Score);
    const p2Score = document.createElement("div");
    boardContainer.appendChild(p2Score);

    function playGame() {
        cells.forEach(cell => {
            cell.addEventListener("mousedown", (e) => {
                
                const row = Number(e.currentTarget.dataset.row);
                const col = Number(e.currentTarget.dataset.column);

                if (cell.textContent === "" && gameOver === false) {
                    if (turn === player1) {
                        cell.textContent = `${player1.marker}`;
                        board.boardArray[row][col] = player1.marker;
                        if (winCheck(board.boardArray, player1.marker)) {
                            winner = player1;
                            player1.score++;
                            prevWin = player1;
                            gameOver = true;
                        } else {
                            turn = player2;
                            p1Name.style.color = "black";
                            p2Name.style.color = "blue";
                        }
                    } else if (turn === player2) {
                        cell.textContent = `${player2.marker}`;
                        board.boardArray[row][col] = player2.marker;
                        if (winCheck(board.boardArray, player2.marker)) {
                            winner = player2;
                            player2.score++;
                            prevWin = player2;
                            gameOver = true;
                        } else {
                            turn = player1;
                            p2Name.style.color = "black";
                            p1Name.style.color = "blue";
                        }
                    }
                    full = board.boardArray.every(x => x.every(y => y !== ""));
    
                    if (full && winner === null) {
                        tie.textContent = "It's a tie!"
                    } else if (winner !== null) {
                        win.textContent = `${winner.name} wins!`
                        p1Score.classList.add("p1Score");
                        p1Score.textContent = `${player1.score}`;
                        p2Score.classList.add("p2Score");
                        p2Score.textContent = `${player2.score}`;
                    } 
                }
            });
        });
    }
    return { winner };
}

gameControl();