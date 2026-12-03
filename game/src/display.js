// Paints game state into the page. One job: DOM output, no rules and no input.
import { RUNG_COUNT } from './game-rules.js';

export function createDisplay() {
  const app = document.getElementById('app');
  const hook = document.getElementById('hook');
  const message = document.getElementById('message');
  const score = document.getElementById('score');
  const rung = document.getElementById('rung');
  const ladder = document.getElementById('ladder');
  const overlayTitle = document.querySelector('#overlay h1');
  const overlayPrompt = document.getElementById('overlay-prompt');
  const input = document.getElementById('guess');

  function paintRungs(words) {
    ladder.replaceChildren();
    for (let i = 0; i < RUNG_COUNT; i++) {
      const row = document.createElement('div');
      row.className = i < words.length ? 'rung' : 'rung empty';

      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = String(i + 1).padStart(2, '0');

      const word = document.createElement('span');
      word.className = 'word';
      word.textContent = i < words.length ? words[i].word : `rung ${i + 1}`;

      const echo = document.createElement('span');
      echo.className = 'echo';
      if (i < words.length) {
        echo.textContent = words[i].echoes.length
          ? `echo: ${words[i].echoes.join(' ')}`
          : 'no echo';
      } else {
        echo.textContent = 'waiting';
      }

      const pts = document.createElement('span');
      pts.className = 'pts';
      pts.textContent = i < words.length ? `+${words[i].points}` : '—';

      row.append(num, word, echo, pts);
      ladder.append(row);
    }
  }

  return {
    render(state) {
      app.dataset.screen = state.screen;
      hook.textContent = state.hook.toUpperCase();
      score.textContent = String(state.score);
      rung.textContent = `Rung ${state.words.length} / ${RUNG_COUNT}`;
      message.textContent = state.message.text;
      message.className = `message ${state.message.tone ?? ''}`.trim();
      paintRungs(state.words);

      if (state.screen === 'start') {
        overlayTitle.textContent = 'Hook & Ladder';
        overlayPrompt.textContent = 'Press ENTER to play';
      }
      if (document.activeElement !== input) input.value = state.input ?? '';
    },
  };
}
