// The circuit is one rounded-rectangle ring: a wide road around a grass infield.
export const OUTER = { x: 80, y: 90, w: 864, h: 560, r: 90 };
export const INNER = { x: 210, y: 190, w: 604, h: 360, r: 60 };
export const FINISH_X = 512;

/** True when a point sits on the road, not in the infield or outside the circuit. */
export function onRoad(x, y) {
  const inOuter = x > OUTER.x && x < OUTER.x + OUTER.w && y > OUTER.y && y < OUTER.y + OUTER.h;
  const inInner = x > INNER.x && x < INNER.x + INNER.w && y > INNER.y && y < INNER.y + INNER.h;
  return inOuter && !inInner;
}
