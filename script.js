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


function makePlayer(name, marker) {
    const playerName = name;
    const playerMarker = marker;

    return {
        getName() {
            return playerName;
        },

        getMarker() {
            return playerMarker;
        }
    }
}


