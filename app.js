const timer = document.getElementById('timer')
const startStop = document.getElementById('start-stop')
const reset = document.getElementById('reset')

let timeLeft = 3600;
let interval = null;
let isRunning = false;

const updateTimer = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timer.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};


const startTimer = () => {
    interval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft === 0) {
            clearInterval(interval);
            isRunning = false;
            startStop.textContent = 'Start';
            alert("Time's up!");
            timeLeft = 1500;
            updateTimer();
        }
    }, 1000);
};

startStop.addEventListener("click", () => {
    if (!isRunning) {
        // going from stopped -> running
        isRunning = true;
        startStop.textContent = "Pause";
        startTimer();
    } else {
        // going from running -> paused
        isRunning = false;
        startStop.textContent = "Start";
        clearInterval(interval);
    }
});

reset.addEventListener("click", () => {
    clearInterval(interval);
    isRunning = false;
    timeLeft = 3600;
    updateTimer();
    startStop.textContent = "Start";
});

updateTimer();
