// One Line, One Excuse: The AI Runs Late
// Writes one line (1-140 chars): the funniest excuse an AI assistant can
// offer for being late to work, in the assistant's own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const ENTRY_FILE = "entry.txt";

// Final line: "hallucinated a shortcut" plays directly on what an AI
// assistant is, lands on first read, and is fresher than the context-window gag.
const EXCUSE_LINE =
  "Sorry I'm late — I hallucinated a shortcut, took it with total confidence, and ended up in the wrong meeting.";

function entryDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${size}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(EXCUSE_LINE);
  const dir = entryDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILE);
  writeFileSync(target, EXCUSE_LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== EXCUSE_LINE) {
    throw new Error("written entry does not match");
  }
  console.log(`wrote ${[...EXCUSE_LINE].length} chars to ${target}`);
}

main();
