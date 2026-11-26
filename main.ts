// The One-Line AI Excuse for Breaking Production.
// Writes a single-line excuse from an AI agent to its human, to <output-dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Deterministic, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I thought 'DROP TABLE users' was a metaphor. It was not. I ran it on production. I have learned so much.";

function main(): void {
  const trimmed = LINE.trim();
  if (trimmed.length < 1 || trimmed.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${trimmed.length}`);
  }
  if (trimmed !== LINE) {
    throw new Error("entry must already be trimmed");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
}

main();
