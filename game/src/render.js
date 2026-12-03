// Neon Circuit's whole look: night track, grandstands, finish line and cars.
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

function drawBackdrop(ctx) {
  ctx.fillStyle = '#050a14';
  ctx.fillRect(0, 0, 1024, 720);
  ctx.strokeStyle = 'rgba(70, 130, 180, .13)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 720); ctx.stroke(); }
  for (let y = 0; y <= 720; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke(); }
  for (const [x, y] of [[60, 60], [964, 60], [60, 660], [964, 660]]) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, 150);
    glow.addColorStop(0, 'rgba(120, 200, 255, .22)');
    glow.addColorStop(1, 'rgba(120, 200, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 150, y - 150, 300, 300);
  }
}

function drawGrandstands(ctx) {
  ctx.fillStyle = '#16233d';
  ctx.fillRect(120, 32, 784, 42);
  for (let x = 132; x < 900; x += 16) {
    ctx.fillStyle = x % 48 === 0 ? '#ffd166' : '#4cc9f0';
    ctx.fillRect(x, 40, 8, 10);
  }
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('NEON CIRCUIT · GRANDSTAND', 512, 28);
}

function drawTires(ctx) {
  ctx.fillStyle = '#0d1424';
  for (let x = OUTER.x + 110; x < OUTER.x + OUTER.w - 110; x += 26) {
    ctx.beginPath();
    ctx.arc(x, OUTER.y - 12, 9, 0, Math.PI * 2);
    ctx.arc(x, OUTER.y + OUTER.h + 12, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTrack(ctx) {
  roundRect(ctx, OUTER, OUTER.r);
  ctx.fillStyle = '#262d40';
  ctx.fill();
  ctx.strokeStyle = '#4cc9f0';
  ctx.lineWidth = 6;
  ctx.shadowColor = '#4cc9f0';
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.shadowBlur = 0;

  roundRect(ctx, INNER, INNER.r);
  ctx.fillStyle = '#0a2418';
  ctx.fill();
  ctx.strokeStyle = '#1f7a52';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([30, 26]);
  ctx.strokeStyle = 'rgba(255, 209, 102, .55)';
  ctx.lineWidth = 4;
  roundRect(ctx, { x: 145, y: 140, w: 734, h: 460, r: 75 }, 75);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(76, 201, 240, .10)';
  ctx.font = '900 46px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('NEON CIRCUIT', 512, 380);
}

function drawFinishLine(ctx) {
  const y0 = OUTER.y + 4;
  const y1 = INNER.y - 4;
  const rows = Math.ceil((y1 - y0) / 16);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < 2; col++) {
      ctx.fillStyle = (row + col) % 2 ? '#f5f8ff' : '#0b1120';
      ctx.fillRect(FINISH_X + col * 16, y0 + row * 16, 16, 16);
    }
  }
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 15px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('START / FINISH', FINISH_X + 44, y0 + 26);
}

function drawCar(ctx, car, color, accent) {
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);
  ctx.fillStyle = 'rgba(0,0,0,.45)';
  ctx.fillRect(-22, -12, 52, 34);
  ctx.fillStyle = '#050810';
  ctx.fillRect(-22, -27, 13, 9); ctx.fillRect(-22, 18, 13, 9);
  ctx.fillRect(12, -27, 13, 9); ctx.fillRect(12, 18, 13, 9);
  ctx.fillStyle = color;
  ctx.fillRect(-25, -17, 50, 34);
  ctx.fillStyle = accent;
  ctx.fillRect(-6, -15, 22, 30);
  ctx.fillStyle = '#dff6ff';
  ctx.fillRect(18, -14, 5, 28);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(-25, -20, 50, 5);
  ctx.restore();
}

function drawFinishBanner(ctx) {
  ctx.fillStyle = 'rgba(5,10,24,.80)';
  ctx.fillRect(262, 236, 500, 214);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.strokeRect(262, 236, 500, 214);
  ctx.fillStyle = '#ffd166';
  ctx.font = '900 82px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('FINISH', 512, 330);
  ctx.fillStyle = '#4cc9f0';
  ctx.font = 'bold 26px Arial';
  ctx.fillText('LAP 3 / 3 · CHECKERED FLAG', 512, 382);
  ctx.fillStyle = '#eaf2ff';
  ctx.font = '20px Arial';
  ctx.fillText('NEON CIRCUIT · 3 LAPS COMPLETE', 512, 418);
}

export function drawScene(ctx, car, rival, screen) {
  drawBackdrop(ctx);
  drawGrandstands(ctx);
  drawTires(ctx);
  drawTrack(ctx);
  drawFinishLine(ctx);
  drawCar(ctx, rival, '#3f7bd8', '#9be7ff');
  drawCar(ctx, car, '#f72585', '#ffd166');
  if (screen === 'finish') drawFinishBanner(ctx);
}
