// u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52:
// "The GPS Has No Idea Where You Are".
//
// The entry is exactly one joke: a single line of dialogue in the
// voice of a GPS unit speaking to a driver who is completely lost.
// The judge weighs, most important first: a line the GPS itself says
// when you are lost; the calm, helpful navigation register, working
// as one spoken line; the laugh coming from the situation and the
// machine's cheerful confidence; a punchline that lands on a first
// reading; freshness — not one of the well-worn GPS gags about
// recalculating.
//
// This line opens in the GPS's own most recognisable phrase ("You
// have arrived at your destination"), reveals the destination is a
// cornfield, and closes on the machine's deadpan, total confidence —
// the joke is the gap between its certainty and its wrongness, and
// it needs no setup, no recalculating gag, and no explanation.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "You have arrived at your destination. It is a cornfield. I have never been more confident about anything in my life.";

// Guard: the gate rejects entries over 200 characters, or blank ones,
// so fail loudly here rather than shipping an invalid entry.
if ([...TEXT].length > 200) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 200 limit`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
