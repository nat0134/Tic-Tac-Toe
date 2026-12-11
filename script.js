/**
 * 1. 10x10 array game board
 * 2. Two player objects
 * 3. X & 0 Markers assigned to two players
 * 4. Object for game controller
 * 5. Initialise the game when start button is clicked
 * 6. each player takes turn to place their mark on the board in an empty cell
 *    else throws an error is the cell has already been taken
 * 7. continues until a player wins if 3 of the same marker aligns hence end the round
 * 8. announce the win
 * 9. refresh gameboard if new game button is clicked
 */

function players(name, marker, score) {
    const player = { name, marker, score };
    player.name = prompt("Enter name");

    return player;
}

function gameBoard() {
    const boardArray = [];

    for (let i = 0; i < 3; i++) {
        boardArray[i] = [];
        for (let j = 0; j < 3; j++) {
            boardArray[i][j] = "";
        } 
    }

    return { boardArray };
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

    let player1 = players();
    player1.marker = "X";
    player1.score = 0;

    let player2 = players();
    player2.marker = "O";
    player2.score = 0;
    
    let turn = player1;
    let winner = null;
    let full = board.boardArray.every(x => x.every(y => y !== ""));

    while (full  && winner === null) {
        if (turn === player1) {
            let row = prompt("Select a row");
            let col = prompt("Select a column");
            row = Number(row);
            col = Number(col);
            
            while (row > 2 || col > 2 || row < 0 || col < 0 || 
                  board.boardArray[row][col] !== "") {
                row = prompt("Invalid cell! Enter another row");
                col = prompt("Invalid cell! Enter another column");
                row = Number(row);
                col = Number(col);
            }
            
            board.boardArray[row][col] = player1.marker;

            if (winCheck(board.boardArray, player1.marker)) {
                winner = player1;
                player1.score++;
                return { winner };
            } else {
                turn = player2;
            }
        } else if (turn === player2) {
            let row = prompt("Select a row");
            let col = prompt("Select a column");
            row = Number(row);
            col = Number(col);
            
            while (row > 2 || col > 2 || row < 0 || col < 0 || 
                  board.boardArray[row][col] !== "") {
                row = prompt("Invalid cell! Enter another row");
                col = prompt("Invalid cell! Enter another column");
                row = Number(row);
                col = Number(col);
            }

            board.boardArray[row][col] = player2.marker;
            
            if (winCheck(board.boardArray, player2.marker)) {
                winner = player2;
                player2.score++;
                return { winner };
            } else {
                turn = player1;
            }
        }

        full = board.boardArray.every(x => x.every(y => y !== ""));
    }
    
    return { winner, board };
}
