// Pure rules for Hook & Ladder: the hook, the echo bonus, and validation.
// Kept apart from rendering so each file has one clear job.
import { WORD_SET } from './word-bank.js';

export const RUNG_COUNT = 6;
export const FIRST_HOOK = 's';

/** The last letter of a word becomes the next hook. */
export function hookFor(word) {
  return word[word.length - 1];
}

/** Letters the new word carries over from the word before it, once each. */
export function echoLetters(previous, current) {
  if (!previous) return [];
  const before = new Set(previous);
  const echoes = [];
  for (const letter of new Set(current)) {
    if (before.has(letter)) echoes.push(letter);
  }
  return echoes.sort();
}

/** Length pays one point a letter; each echo letter pays a two-point bonus. */
export function scoreWord(word, previous) {
  const echoes = echoLetters(previous, word);
  return {
    base: word.length,
    echoes,
    echoCount: echoes.length,
    points: word.length + 2 * echoes.length,
  };
}

/** A guess must be a known word, at least three letters, starting at the hook. */
export function validateGuess(raw, hook, used) {
  const word = raw.trim().toLowerCase();
  if (word.length < 3) return { ok: false, reason: 'Use at least three letters.' };
  if (word[0] !== hook) return { ok: false, reason: `Your word must start with ${hook.toUpperCase()}.` };
  if (!WORD_SET.has(word)) return { ok: false, reason: 'Not in the word bank — try a common word.' };
  if (used.has(word)) return { ok: false, reason: 'That word is already on the ladder.' };
  return { ok: true, word };
}
