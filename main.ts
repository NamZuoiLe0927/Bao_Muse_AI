import { readFileSync, writeFileSync } from 'node:fs';

// make.fun one-line entry: the text lives in its own bounty folder so one
// repository can hold several competitions on separate branches.
const jokeUrl = new URL('./bounties/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/joke.txt', import.meta.url);
const joke = readFileSync(jokeUrl, 'utf8').trim();
writeFileSync('/output/entry.txt', joke, 'utf8');
