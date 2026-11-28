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
let intervalIDSeconds = null;

startBtn.addEventListener('click', () => {
    // Stop timer
    stopTimer();
    // Reset Timer
    resetTimer();
    
    // Change opacity of startBtn&resetBtn-DisableStartBtn
    startBtn.style.opacity = '0.6';
    startBtn.disabled = true;
    resetBtn.style.opacity = '1';
    
    // Start the timer
    intervalID = setInterval(() => {
        milliseconds++;
        time.textContent =  `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`
        if(milliseconds === 100){
            seconds += 1;
            milliseconds = 0;
        }
        // update seconds
        if(seconds > 0){
             time.textContent =  `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`
        }
        if(seconds >= 60){
            seconds = 0;
            minutes += 1;
            console.log(minutes)
            time.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
        }
    }, 10);
});

function resetTimer(){
    // EventListener
    resetBtn.addEventListener('click', () => {
        // Stop timer
        clearInterval(intervalID);
        //change opacity
        resetBtn.style.opacity = '0.6';
        time.textContent = '00:00:00';
        startBtn.style.opacity = '1';
        stopBtn.style.opacity = '1';
        startBtn.disabled = false;
        // reset seconds
        seconds = 0;
    });
};


function stopTimer(){
    
    // stop opacity-enableBtn
    stopBtn.style.opacity = '1';
    stopBtn.disabled = false;
    // Event listener for stopBtn
    stopBtn.addEventListener('click', () => {
        stopBtn.disabled = true;
        stopBtn.style.opacity = '0.6';
        startBtn.disabled = false;
        startBtn.style.opacity = '1';
        clearInterval(intervalID);
    });
};