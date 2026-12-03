// Three staged but real renders of the game, used only for screenshots.
export function stageShot(name) {
  if (name === 'play') {
    return {
      screen: 'play',
      car: { x: 596, y: 140, angle: 0, speed: 148, lap: 2 },
      rival: { x: 676, y: 152, angle: 0, speed: 142 },
      hud: ['LAP 2/3', '148 KM/H', 'POS 1/4'],
    };
  }
  if (name === 'finish') {
    return {
      screen: 'finish',
      car: { x: 512, y: 140, angle: 0, speed: 176, lap: 3 },
      rival: { x: 620, y: 158, angle: 0, speed: 160 },
      hud: ['LAP 3/3', '176 KM/H', 'POS 1/4'],
    };
  }
  return {
    screen: 'start',
    car: { x: 430, y: 140, angle: 0, speed: 0, lap: 1 },
    rival: { x: 470, y: 158, angle: 0, speed: 0 },
    hud: ['LAP 1/3', '0 KM/H', 'POS 1/4'],
  };
}
