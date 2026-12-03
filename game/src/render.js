// All drawing lives here: track, checkered finish line, cars and the scene.
import { OUTER, INNER, FINISH_X } from './track.js';

function roundRect(ctx, box, radius) {
  const { x, y, w, h } = box;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawTrack(ctx) {
  ctx.fillStyle = '#07110d';
  ctx.fillRect(0, 0, 1024, 720);
  ctx.strokeStyle = 'rgba(40, 90, 70, .35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < 1024; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 720); ctx.stroke(); }

  roundRect(ctx, OUTER, OUTER.r);
  ctx.fillStyle = '#22283a';
  ctx.fill();
  ctx.strokeStyle = '#4cc9f0';
  ctx.lineWidth = 5;
  ctx.stroke();

  roundRect(ctx, INNER, INNER.r);
  ctx.fillStyle = '#0b2418';
  ctx.fill();
  ctx.strokeStyle = '#1d6b4a';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([26, 22]);
  ctx.strokeStyle = 'rgba(255, 209, 102, .45)';
  ctx.lineWidth = 3;
  roundRect(ctx, { x: 145, y: 140, w: 734, h: 460, r: 75 }, 75);
  ctx.stroke();
  ctx.restore();

  for (let y = OUTER.y + 2, i = 0; y < INNER.y - 2; y += 16, i++) {
    for (let col = 0; col < 2; col++) {
      ctx.fillStyle = (i + col) % 2 ? '#f2f5ff' : '#101522';
      ctx.fillRect(FINISH_X + col * 16, y, 16, 16);
    }
  }
}

function drawCar(ctx, car, color) {
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);
  ctx.fillStyle = '#050810';
  ctx.fillRect(-22, -26, 12, 8); ctx.fillRect(-22, 18, 12, 8);
  ctx.fillRect(12, -26, 12, 8); ctx.fillRect(12, 18, 12, 8);
  ctx.fillStyle = color;
  ctx.fillRect(-24, -16, 48, 32);
  ctx.fillStyle = '#9be7ff';
  ctx.fillRect(-4, -13, 18, 26);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(20, -12, 5, 24);
  ctx.restore();
}

export function drawScene(ctx, car, rival, screen) {
  drawTrack(ctx);
  drawCar(ctx, rival, '#3f7bd8');
  drawCar(ctx, car, '#f72585');
  if (screen === 'finish') {
    ctx.fillStyle = 'rgba(5,10,24,.72)';
    ctx.fillRect(280, 240, 464, 200);
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 76px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('FINISH', 512, 326);
    ctx.font = '700 26px Arial';
    ctx.fillText('LAP 3 / 3 · CHECKERED FLAG', 512, 374);
  }
}
