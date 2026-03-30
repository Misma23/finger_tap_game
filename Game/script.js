let score = 0;
let time = 10;
let gameRunning = false;
let timer;

const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const tapBtn = document.getElementById("tapBtn");

tapBtn.addEventListener("click", () => {
    if (gameRunning) {
        score++;
        scoreDisplay.textContent = score;
    }
});

function startGame() {
    score = 0;
    time = 10;
    gameRunning = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    clearInterval(timer);

    timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time <= 0) {
            clearInterval(timer);
            gameRunning = false;
            alert("Game Over! Your Score: " + score);
        }
    }, 1000);
}

// Start automatically
startGame();