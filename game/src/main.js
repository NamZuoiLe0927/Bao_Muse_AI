// Boot, input and the frame loop. Three laps, then a finish flag on the HUD.
import { createCar, drive } from './car.js';
import { drawScene } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('track');
const ctx = canvas.getContext('2d');
const app = document.getElementById('app');
const hud = [document.getElementById('lap'), document.getElementById('speed'), document.getElementById('position')];
const keys = new Set();
const car = createCar();
const rival = { x: 470, y: 158, angle: 0, speed: 0 };
let screen = 'start';

function paint(stage) {
  app.dataset.screen = stage.screen;
  hud.forEach((node, i) => { node.textContent = stage.hud[i]; });
  drawScene(ctx, stage.car, stage.rival, stage.screen);
}

function loop() {
  requestAnimationFrame(loop);
  if (screen !== 'play') return;
  drive(car, keys, 1 / 60);
  rival.speed += (150 - rival.speed) * 0.01;
  rival.x += Math.cos(rival.angle) * rival.speed / 60;
  if (rival.x > 790) rival.x = 300;
  paint({ screen, car, rival, hud: [`LAP ${car.lap}/3`, `${Math.round(car.speed)} KM/H`, 'POS 1/4'] });
}

window.addEventListener('keydown', (event) => {
  keys.add(event.key);
  if (event.key === 'Enter' && screen !== 'play') { screen = 'play'; car.lap = 1; }
});
window.addEventListener('keyup', (event) => keys.delete(event.key));

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  const stage = stageShot(shot);
  paint(stage);
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
} else {
  loop();
}
