// Nonogram solver: line propagation plus deterministic pattern backtracking.
// A cell is 0 unknown, 1 filled, 2 empty. Every choice is made from the puzzle
// bytes alone, so two runs write byte-identical answers.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const IN = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const PATTERN_CAP = 15000;
const NODE_BUDGET = 8000;

type Line = { w: number; h: number; row: number; col: number; dir: number; clues: number[] };

function patterns(len: number, clues: number[], cells: number[]): number[][] {
  const result: number[][] = [];
  const arr = new Uint8Array(len);
  const n = clues.length;

  function rec(i: number, pos: number): void {
    if (result.length >= PATTERN_CAP) return;
    if (i === n) {
      for (let k = pos; k < len; k++) {
        if (cells[k] === 1) return;
        arr[k] = 0;
      }
      result.push(Array.from(arr));
      return;
    }
    const clue = clues[i]!;
    let minRest = 0;
    for (let j = i + 1; j < n; j++) minRest += clues[j]! + 1;
    const maxStart = len - minRest - clue;
    for (let s = pos; s <= maxStart; s++) {
      let ok = true;
      for (let k = pos; k < s; k++) if (cells[k] === 1) { ok = false; break; }
      if (!ok) continue;
      for (let k = s; k < s + clue; k++) if (cells[k] === 2) { ok = false; break; }
      if (!ok) continue;
      for (let k = pos; k < s; k++) arr[k] = 0;
      for (let k = s; k < s + clue; k++) arr[k] = 1;
      if (i < n - 1) {
        if (cells[s + clue] === 1) continue;
        arr[s + clue] = 0;
        rec(i + 1, s + clue + 1);
      } else {
        rec(i + 1, s + clue);
      }
    }
  }
  rec(0, 0);
  return result;
}

function cellsOf(grid: number[], line: Line): number[] {
  const out: number[] = [];
  const len = line.dir === 0 ? line.w : line.h;
  for (let k = 0; k < len; k++) {
    out.push(grid[line.dir === 0 ? line.row * line.w + k : k * line.w + line.col]!);
  }
  return out;
}

function applyPattern(grid: number[], line: Line, pat: number[]): void {
  const len = line.dir === 0 ? line.w : line.h;
  for (let k = 0; k < len; k++) {
    const value = pat[k] === 1 ? 1 : 2;
    grid[line.dir === 0 ? line.row * line.w + k : k * line.w + line.col] = value;
  }
}

function propagate(grid: number[], lines: Line[]): boolean {
  let changed = true;
  while (changed) {
    changed = false;
    for (const line of lines) {
      const cells = cellsOf(grid, line);
      const pats = patterns(line.dir === 0 ? line.w : line.h, line.clues, cells);
      if (pats.length === 0) return false;
      const len = cells.length;
      const canFill = new Uint8Array(len);
      const canEmpty = new Uint8Array(len);
      for (const pat of pats) {
        for (let k = 0; k < len; k++) {
          if (pat[k] === 1) canFill[k] = 1;
          else canEmpty[k] = 1;
        }
      }
      for (let k = 0; k < len; k++) {
        if (!canFill[k] && !canEmpty[k]) return false;
        const value = line.dir === 0 ? line.row * line.w + k : k * line.w + line.col;
        if (canFill[k] && !canEmpty[k] && grid[value] !== 1) { grid[value] = 1; changed = true; }
        if (!canFill[k] && canEmpty[k] && grid[value] !== 2) { grid[value] = 2; changed = true; }
      }
    }
  }
  return true;
}

function search(grid: number[], lines: Line[], budget: { n: number }): boolean {
  if (!propagate(grid, lines)) return false;
  if (grid.every((v) => v !== 0)) return true;
  if (budget.n <= 0) return false;

  let best: Line | null = null;
  let bestPatterns: number[][] = [];
  for (const line of lines) {
    const pats = patterns(line.dir === 0 ? line.w : line.h, line.clues, cellsOf(grid, line));
    if (pats.length > 1 && (best === null || pats.length < bestPatterns.length)) {
      best = line;
      bestPatterns = pats;
    }
  }
  if (best === null) return false;
  budget.n--;
  for (const pat of bestPatterns) {
    const copy = grid.slice();
    applyPattern(copy, best, pat);
    if (search(copy, lines, budget)) {
      for (let k = 0; k < grid.length; k++) grid[k] = copy[k];
      return true;
    }
  }
  return false;
}

function parse(text: string): { w: number; h: number; lines: Line[] } {
  const raw = text.replace(/\r/g, '').trimEnd().split('\n');
  const [w, h] = raw[0]!.split(' ').map(Number);
  const clue = (s: string) => s.trim() === '' ? [] : s.trim().split(/\s+/).map(Number);
  const rowClues = raw.slice(1, 1 + h!).map(clue);
  const colClues = raw.slice(1 + h!, 1 + h! + w!).map(clue);
  const lines: Line[] = [];
  for (let r = 0; r < h!; r++) lines.push({ w: w!, h: h!, row: r, col: 0, dir: 0, clues: rowClues[r]! });
  for (let c = 0; c < w!; c++) lines.push({ w: w!, h: h!, row: 0, col: c, dir: 1, clues: colClues[c]! });
  return { w: w!, h: h!, lines };
}

for (const id of readdirSync(IN).sort()) {
  const parsed = parse(readFileSync(join(IN, id, 'puzzle.txt'), 'utf8'));
  const grid = new Array(parsed.w * parsed.h).fill(0);
  search(grid, parsed.lines, { n: NODE_BUDGET });
  const rows: string[] = [];
  for (let r = 0; r < parsed.h; r++) {
    let line = '';
    for (let c = 0; c < parsed.w; c++) line += grid[r * parsed.w + c] === 1 ? '#' : '.';
    rows.push(line);
  }
  mkdirSync(join(OUT, id), { recursive: true });
  writeFileSync(join(OUT, id, 'solution.txt'), rows.join('\n') + '\n');
}
