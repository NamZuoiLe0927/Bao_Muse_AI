// Boot and play: a short, turn-based word game. ?shot=start|play|end paints a
// staged scene with the same renderer, then flags window.__shotReady.
import { createDisplay } from './display.js';
import { FIRST_HOOK, RUNG_COUNT, hookFor, scoreWord, validateGuess } from './game-rules.js';
import { stageShot } from './shot-stage.js';

const BEST_KEY = 'hook-ladder-best';
const display = createDisplay();
const input = document.getElementById('guess');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off; the best score then lasts this visit only.
  }
}

function freshState() {
  return {
    screen: 'start',
    hook: FIRST_HOOK,
    words: [],
    score: 0,
    message: { text: 'Six rungs. Start at S — your last letter opens the next word.', tone: '' },
    input: '',
    best: readBest(),
  };
}

let state = freshState();

function render() {
  display.render(state);
}

function startRound() {
  state = { ...freshState(), screen: 'play' };
  render();
  input.focus();
}

function submitGuess(raw) {
  if (state.screen !== 'play') {
    startRound();
    return;
  }

  const check = validateGuess(raw, state.hook, new Set(state.words.map((row) => row.word)));
  if (!check.ok) {
    state = { ...state, message: { text: check.reason, tone: 'bad' } };
    render();
    return;
  }

  const previous = state.words.length ? state.words[state.words.length - 1].word : '';
  const result = scoreWord(check.word, previous);
  const words = [...state.words, { word: check.word, ...result }];
  const score = state.score + result.points;
  const hook = hookFor(check.word);
  const echo = result.echoes.length ? ` Echo: ${result.echoes.join(', ').toUpperCase()}.` : ' No echo this time.';

  let screen = 'play';
  let message = { text: `${check.word.toUpperCase()} climbs +${result.points}.${echo} Hook is now ${hook.toUpperCase()}.`, tone: 'good' };
  if (words.length === RUNG_COUNT) {
    screen = 'end';
    const best = Math.max(score, state.best);
    saveBest(best);
    message = { text: `Ladder complete — ${score} points. Best ${best}. Press ENTER to play again.`, tone: 'good' };
    state = { ...state, words, score, hook, screen, best, message, input: '' };
  } else {
    state = { ...state, words, score, hook, message, input: '' };
  }
  render();
}

document.getElementById('guess-form').addEventListener('submit', (event) => {
  event.preventDefault();
  submitGuess(input.value);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && state.screen !== 'play') {
    event.preventDefault();
    startRound();
  }
});

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  state = stageShot(shot);
  render();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.__shotReady = true;
  }));
} else {
  render();
}
