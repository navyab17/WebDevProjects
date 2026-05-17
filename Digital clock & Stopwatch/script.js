function updateClock() {
  let now = new Date();
  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');

  document.getElementById("clock").innerText =
    `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);

let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function updateStopwatch() {
  seconds++;

  if(seconds == 60) {
    seconds = 0;
    minutes++;
  }

  if(minutes == 60) {
    minutes = 0;
    hours++;
  }

  let h = String(hours).padStart(2, '0');
  let m = String(minutes).padStart(2, '0');
  let s = String(seconds).padStart(2, '0');

  document.getElementById("stopwatch").innerText =
    `${h}:${m}:${s}`;
}

function start() {
  if(timer !== null) return;
  timer = setInterval(updateStopwatch, 1000);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  seconds = 0;
  minutes = 0;
  hours = 0;
  document.getElementById("stopwatch").innerText = "00:00:00";
}