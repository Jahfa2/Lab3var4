'use strict';

const writing = document.getElementById('writing');
document.getElementById('replay-writing').addEventListener('click', () => {
  writing.classList.remove('run');
  // Повторная компоновка гарантирует перезапуск CSS-таймеров всех сплайнов.
  void writing.getBoundingClientRect();
  writing.classList.add('run');
});

const range = document.getElementById('flight-range');
const scene = document.getElementById('flight-scene');
const percent = document.getElementById('flight-percent');
const flightState = document.getElementById('flight-state');
let moving = false;
let stopTimer;

function drawFlight() {
  const value = Number(range.value);
  scene.style.setProperty('--progress', value + '%');
  scene.style.setProperty('--position', value / 100);
  percent.value = value + '%';
  scene.classList.toggle('arrived', value === 100);
  scene.classList.toggle('flying', value > 0 && value < 100);
  if (value === 0) flightState.textContent = 'Начальное состояние · Донецк';
  else if (value === 100) flightState.textContent = 'Конечное состояние · Москва';
  else flightState.textContent = moving ? 'Самолёт в движении' : 'Маршрут пройден на ' + value + '%';
}
range.addEventListener('pointerdown', () => {
  moving = true;
  drawFlight();
});
window.addEventListener('pointerup', () => {
  if (!moving) return;
  moving = false;
  drawFlight();
});
range.addEventListener('pointercancel', () => {
  moving = false;
  drawFlight();
});
range.addEventListener('input', () => {
  moving = true;
  drawFlight();
  clearTimeout(stopTimer);
  stopTimer = setTimeout(() => {
    moving = false;
    drawFlight();
  }, 450);
});
document.getElementById('reset-flight').addEventListener('click', () => {
  range.value = 0;
  moving = false;
  clearTimeout(stopTimer);
  drawFlight();
  range.focus();
});
drawFlight();
