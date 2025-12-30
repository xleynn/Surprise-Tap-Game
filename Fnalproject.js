const circle = document.getElementById("circle");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timerDisplay");
const startScreen = document.getElementById("startScreen");
const playBtn = document.getElementById("playBtn");

let speed = 1500;
let timer;
let score = 0;
let timeLeft = 60; 
let countdown;    

function randomPosition() {
    const maxX = window.innerWidth - 60;
    const maxY = window.innerHeight - 60;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    circle.style.left = x + "px";
    circle.style.top = y + "px";
}

function updateScore() {
    score++;
    scoreDisplay.textContent = "Score: " + score;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function startTimer() {
    countdown = setInterval(() => {
        timeLeft--; 
        timerDisplay.textContent = "Time: " + formatTime(timeLeft);
        
        if (timeLeft <= 0) {
            clearInterval(countdown);
            clearTimeout(timer);
            circle.style.display = "none";
            alert("Time's up! Your Score is: " + score);
            location.reload();
        }
    }, 1000);
}

function showCircle() {
    randomPosition();
    circle.style.display = "block";
    timer = setTimeout(() => {
        circle.style.display = "none";
        showCircle();
    }, speed);
}

circle.addEventListener("click", () => {
    clearTimeout(timer);
    circle.style.display = "none";
    if (speed > 300) { speed -= 100; }
    updateScore();
    showCircle();
});

playBtn.addEventListener("click", () => {
    startScreen.style.display = "none";
    scoreDisplay.style.display = "block";
    timerDisplay.style.display = "block";
    startTimer(); 
    showCircle();
});