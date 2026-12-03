// Stages the three real in-game scenes a screenshot needs. Each scene is
// painted by the same renderer the player sees; nothing is drawn by hand.
import { FIRST_HOOK, hookFor, scoreWord } from './game-rules.js';

const CHAIN = ['star', 'rain', 'nest', 'turn', 'noodle', 'eagle'];

function ladder(prefix) {
  let previous = '';
  return prefix.map((word) => {
    const result = scoreWord(word, previous);
    previous = word;
    return { word, ...result };
  });
}

function state(screen, words, message, input, best) {
  return {
    screen,
    hook: words.length ? hookFor(words[words.length - 1].word) : FIRST_HOOK,
    words,
    score: words.reduce((sum, row) => sum + row.points, 0),
    message,
    input,
    best,
  };
}

export function stageShot(name) {
  if (name === 'play') {
    const words = ladder(CHAIN.slice(0, 3));
    return state(
      'play',
      words,
      { text: 'Echo N carried from RAIN. The hook is now T — try TURN.', tone: 'good' },
      'turn',
      0,
    );
  }
  if (name === 'end') {
    const words = ladder(CHAIN);
    const score = words.reduce((sum, row) => sum + row.points, 0);
    return state(
      'end',
      words,
      { text: `Ladder complete — 6 words, ${score} points. Press ENTER to climb again.`, tone: 'good' },
      '',
      score,
    );
  }
  return state(
    'start',
    [],
    { text: 'Six rungs. Start at S — your last letter opens the next word.', tone: '' },
    '',
    0,
  );
}
