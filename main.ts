// The Funniest Three-Word Production Outage Alert
// Prints one line: exactly three words, then a brief parenthetical reason,
// at most 140 characters, to /output/entry.txt (or ./entry.txt locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 140;
const REQUIRED_WORDS = 3;
// Meme frame up front; the parenthetical proves it with a specific,
// plausible production catastrophe instead of explaining the joke.
const ENTRY = "Database Chose Violence (the read replica started writing)";

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${entry.length}`);
  }
  const open = entry.indexOf("(");
  if (open < 0 || !entry.endsWith(")")) {
    throw new Error("entry must end with a parenthetical reason");
  }
  const words = entry.slice(0, open).trim().split(/\s+/).filter(Boolean);
  if (words.length !== REQUIRED_WORDS) {
    throw new Error(`exactly three words before the parenthesis, got ${words.length}`);
  }
}

function main(): void {
  validate(ENTRY);
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  try {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, ENTRY + "\n", "utf8");
  } catch {
    writeFileSync("entry.txt", ENTRY + "\n", "utf8");
  }
  console.log(ENTRY);
}

main();
