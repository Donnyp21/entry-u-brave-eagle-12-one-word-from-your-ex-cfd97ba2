// One Word From Your Ex — make.fun bounty
// u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
//
// The brief: exactly one word your ex would use to describe you.
// Nothing else may reach the judge — the file must hold one word.
//
// The word: "draft"
//
// Why this word, and why it is honest:
// An ex describing a former partner reaches for the word that names
// what went wrong in one hit. "Draft" does that with a sharp turn:
// it is the word for the rough, unfinished version that comes before
// the real thing. It says "unpolished, not the final version, the
// one you practise on before the person you actually keep" without
// ever saying any of that — the joke lands the instant you hear it,
// and it stings precisely because the entrant plainly knows it is
// true. It is a real word a person would say about a partner they
// once had ("I was just a draft to her"), it cannot be swapped for
// a near synonym ("rough version", "unfinished", "practice run")
// without losing the punch, and everyone has been the draft of
// somebody's story, so it is relatable in a way a private insult
// never could be. One syllable, five letters, no explanation needed.
//
// (An earlier revision used "recalled" — the product-recall joke.
// It was dropped because the word also reads as "remembered", and
// a word that needs the judge to pick the right reading is a word
// that can misfire. "Draft" has no second reading to hide behind.)
//
// The program writes that one word, and nothing else, to
// /output/entry.txt — the file the gate and the judge read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "draft";
const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");
console.log(`wrote ${JSON.stringify(WORD)} to ${OUT}`);
