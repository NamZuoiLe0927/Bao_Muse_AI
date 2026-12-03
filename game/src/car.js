// A small arcade car: accelerate, brake and steer; off-road costs speed.
import { onRoad } from './track.js';

export function createCar() {
  return { x: 430, y: 140, angle: 0, speed: 0, lap: 1, best: 0 };
}

export function drive(car, keys, dt) {
  const accelerator = keys.has('ArrowUp') || keys.has('w');
  const brake = keys.has('ArrowDown') || keys.has('s');
  const left = keys.has('ArrowLeft') || keys.has('a');
  const right = keys.has('ArrowRight') || keys.has('d');

  if (accelerator) car.speed += 260 * dt;
  if (brake) car.speed -= 340 * dt;
  if (!accelerator && !brake) car.speed *= 0.99;
  if (!onRoad(car.x, car.y)) car.speed *= 0.94;
  car.speed = Math.max(-90, Math.min(300, car.speed));

  if (left) car.angle -= 2.1 * dt * (car.speed / 150);
  if (right) car.angle += 2.1 * dt * (car.speed / 150);

  car.x += Math.cos(car.angle) * car.speed * dt;
  car.y += Math.sin(car.angle) * car.speed * dt;
}
