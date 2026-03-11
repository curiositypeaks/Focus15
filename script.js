
const startingTime = 15; // minutes
let Timer = startingTime * 60;
let timerInterval = null;
let isRunning = false;

const timerElement = document.getElementById("Timer");
const button = document.getElementById("startStopBtn");

// Update display
function updateTimer() {
    if (Timer <= 0) {
        timerElement.innerHTML = "0:00";
        clearInterval(timerInterval);
        isRunning = false;
        button.textContent = "Start";
        alert("Time's up!");
        return;
    }
    const minutes = Math.floor(Timer / 60);
    let seconds = Timer % 60;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    timerElement.innerHTML = `${minutes}:${seconds}`;
    Timer--;
}

// Start / pause button
button.addEventListener("click", () => {
    if (!isRunning) {
        isRunning = true;
        button.textContent = "Pause";
        timerInterval = setInterval(updateTimer, 1000);
    } else {
        isRunning = false;
        button.textContent = "Start";
        clearInterval(timerInterval);
    }
});
// reset button
document.getElementById("resetBtn").addEventListener("click", () => {
    Timer = startingTime * 60;
    updateTimer();
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        button.textContent = "Start";
    }
});
updateTimer(); // show initial time
