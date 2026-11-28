// collect stopwatch & buttons
const time = document.querySelector('#time');
const startBtn = document.querySelector('#start-btn');
const stopBtn = document.querySelector('#stop-btn');
const resetBtn = document.querySelector('#reset-btn');


// Create variables for min-sec-milliseconds
let minutes = 0;
let seconds = 0;
let milliseconds = null;
let intervalID = null;

startBtn.addEventListener('click', () => {
    // stop opacity-enableBtn
    stopBtn.style.opacity = '1';
    stopBtn.disabled = false;

    // Change opacity of startBtn-DisableBtn
    startBtn.style.opacity = '0.6';
    startBtn.disabled = true;
    
    // Start the timer
    intervalID = setInterval(() => {
        milliseconds++;
        time.textContent = `00:${String(milliseconds).padStart(2, '0')}`;
        if(milliseconds === 100){
            milliseconds = 0;
        }
    }, 10);
});

stopBtn.addEventListener('click', () => {
    stopBtn.disabled = true;
    stopBtn.style.opacity = '0.6';
    startBtn.disabled = false;
    startBtn.style.opacity = '1';
    clearInterval(intervalID);
});