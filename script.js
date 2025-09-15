const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const timeDisplay = document.getElementById("time");
const lapsContainer = document.getElementById("laps");
const runningIndicator = document.getElementById("running-indicator");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCounter = 1;

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${minutes}:${seconds}:${milliseconds}`;
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(elapsedTime);
}

function startTimer() {
  if (running) return;
  running = true;
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
  runningIndicator.style.display = "inline-block";
}

function stopTimer() {
  if (!running) return;
  running = false;
  clearInterval(timerInterval);
  runningIndicator.style.display = "none";
}

function resetTimer() {
  stopTimer();
  elapsedTime = 0;
  lapCounter = 1;
  updateDisplay();
  lapsContainer.innerHTML = "<p class='muted'>No laps yet</p>";
}

function addLap() {
  if (elapsedTime === 0) return; 
  const lapTime = formatTime(elapsedTime);
  const lap = document.createElement("div");
  lap.className = "lap";
  lap.innerHTML = `<span>Lap ${lapCounter++}</span><small>${lapTime}</small>`;
  lapsContainer.prepend(lap);
}

// Events
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

// Initial state
updateDisplay();
lapsContainer.innerHTML = "<p class='muted'>No laps yet</p>";
