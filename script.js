let status = document.querySelector("#status");
let restart = document.querySelector("#restart");

let player = "X";
let gameOver = false;

let boxes = [
    box1, box2, box3,
    box4, box5, box6,
    box7, box8, box9
];

let win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
boxes.forEach(function (box) {
    box.addEventListener("click", function () {

        if (box.innerHTML !== "" || gameOver) {
            return;
        }
        box.innerHTML = player;

        let winner = false;
        win.forEach(function (pattern) {

            if (
                boxes[pattern[0]].innerHTML !== "" &&
                boxes[pattern[0]].innerHTML === boxes[pattern[1]].innerHTML &&
                boxes[pattern[1]].innerHTML === boxes[pattern[2]].innerHTML
            ) {
                winner = true;
            }

        });

        if (winner) {
            status.innerHTML = "Player " + player + " Wins!";
            gameOver = true;
            return;
        }

        if (boxes.every(function (box) {
            return box.innerHTML !== "";
        })) {
            status.innerHTML = "Draw!";
            gameOver = true;
            return;
        }

        if (player === "X") {
            player = "O";
        } else {
            player = "X";
        }
    });

});


let winner = false;

restart.addEventListener("click", function () {

    boxes.forEach(function (box) {
        box.innerHTML = "";
    });

    player = "X";
    gameOver = false;

    status.innerHTML = "Player X Turn";

});
