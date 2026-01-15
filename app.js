// ================== MODE SWITCHING (FOCUS / BREAK) ================== //


const timer = document.getElementById('timer');
const startStop = document.getElementById('start-stop');
const reset = document.getElementById('reset');

const studies = document.getElementById('studies');
const breaks = document.getElementById('breaks');
const currentMode = document.getElementById('current-mode');


breaks.addEventListener('click', () => {
    document.body.classList.add('break-mode');
    document.body.classList.remove('focus-mode');

    currentMode.innerText = "Time to Rest";
});

studies.addEventListener('click', () => {
    document.body.classList.add('focus-mode');
    document.body.classList.remove('break-mode');

    currentMode.innerText = "Time to Focus";
});


// ================== MENU TOGGLE ================== // 


const menuWrapper = document.querySelector('.menu-wrapper');
const menuBtn = document.querySelector('#menu');

menuBtn.addEventListener('click', () => {
    menuWrapper.classList.toggle('open');
});


// ================== TIMER LOGIC (START / PAUSE / RESET) ================== //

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
        startStop.classList.add('stop')
        startTimer();
    } else {
        // going from running -> paused
        isRunning = false;
        startStop.textContent = "Start";
        startStop.classList.remove('stop');
        clearInterval(interval);
    }
});

reset.addEventListener("click", () => {
    clearInterval(interval);
    isRunning = false;
    timeLeft = 3600;
    updateTimer();
    startStop.classList.remove('stop')
    startStop.textContent = "Start";
});

updateTimer();


