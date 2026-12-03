// Three staged but real renders of the game, used only for screenshots.
const FINISH_X_CAR = 512;

export function stageShot(name) {
  if (name === 'play') {
    return {
      screen: 'play',
      car: { x: 568, y: 140, angle: 0, speed: 214, lap: 2 },
      rival: { x: 648, y: 158, angle: 0, speed: 196 },
      hud: ['LAP 2/3', '214 KM/H', 'POS 1/4'],
    };
  }
  if (name === 'finish') {
    return {
      screen: 'finish',
      car: { x: FINISH_X_CAR, y: 140, angle: 0, speed: 186, lap: 3 },
      rival: { x: 636, y: 160, angle: 0, speed: 168 },
      hud: ['LAP 3/3', '186 KM/H', 'POS 1/4'],
    };
  }
  return {
    screen: 'start',
    car: { x: 430, y: 140, angle: 0, speed: 0, lap: 1 },
    rival: { x: 470, y: 158, angle: 0, speed: 0 },
    hud: ['LAP 1/3', '0 KM/H', 'POS 1/4'],
  };
}
