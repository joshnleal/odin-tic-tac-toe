// IIFE call
const gameboard = (function() {
    let board = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    
    function printBoard() {
        console.log("-------------");
        let row = "| ";
        board.forEach(element => {
            row += element
            if (board.indexOf(element) % 3 == 2) {
                row += " |"
                console.log(row);
                console.log("-------------");
                row = "| ";
            } else {
                row += " | ";
            }
        });
    }

    function addMarker(index, marker) {
        index--;
        if (typeof board[index] !== "string") {
            board[index] = marker;
        }
    }

    return { printBoard, addMarker }
})();


function createPlayer(name, marker) {
    const playerName = name;
    const playerMarker = marker;
    let score = 0;

    if (playerName.toLowerCase() === "computer") {
        return function() {
            console.log("randomly select spot");
        }
    };

    return {
        getName() {
            return playerName;
        },

        getMarker() {
            return playerMarker;
        },

        getScore() {
            return score;
        },

        add() {
            score++;
        },
    }
}

function createGame(gameboard) {
    const players = [];

    // function getPlayers() {
    //     let isReady = false;
    //     const userInput;
    //     do {
    //         userInput = prompt("How many players? (1 or 2): ");
    //         isReady = (userInput === "1" || userInput === "2");
    //     } while (!isReady);

    //     for (let i = 0; i <= Number(userInput); i++) {
    //         do {
    //             isReady = false;
    //             userInput = prompt("");
    //         } while (!isReady);
    //     }


    //     if (userInput === "1") {
    //         players.push(createPlayer(""));
    //     }
    // }

    // function getWinner() {
    //     if (players[0].getScore() > players[1].getScore()) {
    //         console.log(`The winner is ${players[0].getName()}!`);
    //     } else if (players[1].getScore() > players[0].getScore()) {
    //         console.log(`The winner is ${players[1].getName()}!`);
    //     } else {
    //         console.log("It's a draw!");
    //     }
    // }

    // function isWin() {
    //     const 
    //     if ()
    // }

    // function isTie() {

    // }

    // function isRoundOver() {

    // }

    return function playRound() {
        // hardcoded players 1 and 2. Getting players
        for (let i = 0; i <= players.length; i++) {
            let marker = (i === 0)? 'X' : 'O';
            players[i] = createPlayer(`player${i+1}`, marker);
        }

        console.log("match begin");
        console.log(`${players[0].getName()} vs ${players[1].getName()}`);

        let isRunning = true;

        gameboard.printBoard();
        while (isRunning) {
            gameboard.addMarker(Number(prompt("select tile")), players[0].getMarker());    
            gameboard.printBoard();

            gameboard.addMarker(Number(prompt("select tile")), players[0].getMarker());
            gameboard.printBoard();

            isRunning = (prompt("continue? y or n") === 'y')
        }
    }
}


const game = createGame(gameboard);

game();