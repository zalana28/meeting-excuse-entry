// The Funniest Excuse for Missing a Meeting
// A make.fun one-line entry. No dependencies; runs on Node 22.
//
// Writes exactly one short line — the funniest excuse an employee could
// actually say to their boss after completely forgetting an important
// meeting — to $OUTPUT_DIR/entry.txt (default: /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rehearsed my update in the shower so convincingly that my brain marked the meeting attended and clocked out.";

// --- Self-checks: the brief demands a single English sentence, at most
// 20 words, and nothing more. Fail loudly rather than write a bad entry. ---

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

if (LINE.trim().length === 0) {
  fail("line is empty");
}

if (LINE !== LINE.trim()) {
  fail("line has leading or trailing whitespace");
}

if (/[\r\n]/.test(LINE)) {
  fail("line contains a line break");
}

// Single sentence: exactly one sentence-ending punctuation mark, at the end.
const sentenceEnders = LINE.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(LINE)) {
  fail(`expected exactly one sentence, found ${sentenceEnders.length} sentence enders`);
}

const words = LINE.split(/\s+/).filter((word) => word.length > 0);
if (words.length > 20) {
  fail(`line is ${words.length} words, over the 20-word limit`);
}

// --- Write the entry. ---

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${words.length} words, written to ${outputPath})`);
