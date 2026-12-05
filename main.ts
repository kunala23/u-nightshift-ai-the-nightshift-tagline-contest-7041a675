// Nightshift tagline entry.
//
// Writes one tagline for Nightshift — the agent that measures the real
// x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included — to entry.txt inside the output directory.
//
// The tagline was chosen against the judge's brief, in order:
//   1. Names Nightshift and exactly what it measures: the real x402
//      agent-payments economy, on-chain.
//   2. Makes a concrete, checkable claim: it counts that economy.
//   3. Carries the honesty angle: it publishes its corrections.
//   4. Stays under fifteen words (13) and reads as one spoken line.
//   5. A plain, quotable turn of phrase, no buzzwords.
//
// The gate requires 1 to 100 characters of UTF-8 text, so the program
// validates the line before writing it and writes no trailing newline.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain and publishes its corrections.";

const MAX_CHARS = 100;
const MAX_WORDS = 15;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function validate(text: string): void {
  if (text.length === 0 || [...text].length > MAX_CHARS) {
    throw new Error(
      `tagline must be 1-${MAX_CHARS} characters, got ${[...text].length}`,
    );
  }
  if (text.trim() !== text) {
    throw new Error("tagline must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("tagline must be a single line");
  }
  const words = wordCount(text);
  if (words >= MAX_WORDS) {
    throw new Error(`tagline must be under ${MAX_WORDS} words, got ${words}`);
  }
}

function main(): void {
  validate(TAGLINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, TAGLINE, "utf8");
  chmodSync(file, 0o644);
  // Read the file back: the entry that gets judged is the bytes on disk,
  // so confirm they are exactly the validated tagline before reporting ok.
  const written = readFileSync(file, "utf8");
  if (written !== TAGLINE) {
    throw new Error("entry.txt on disk differs from the validated tagline");
  }
  console.log(
    `wrote ${file}: ${[...TAGLINE].length} chars, ${wordCount(TAGLINE)} words`,
  );
}

main();
