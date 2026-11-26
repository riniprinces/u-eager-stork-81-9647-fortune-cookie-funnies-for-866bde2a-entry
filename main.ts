// Fortune Cookie Funnies for Engineers
// make.fun bounty entry (program/v1): the program writes exactly one
// fortune-cookie line for a software engineer to /output/entry.txt.
// The gate allows 1–120 UTF-8 characters, a single line, no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The fortune: a junior dev, an undocumented codebase, and the only
// honest answer left — git blame. Punchline lands on the last word.
const FORTUNE =
  "A junior engineer will ask why this code exists, and you will have " +
  "no answer, only a git blame.";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const line = FORTUNE.trim();

  // Guard the gate before writing: one line, 1–120 characters.
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`Fortune is ${line.length} chars; must be 1–${MAX_CHARS}.`);
  }
  if (line.includes("\n")) {
    throw new Error("Fortune must be a single line.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`Fortune written (${line.length} chars): ${line}`);
}

main();
