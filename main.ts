// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction line to /output/entry.txt.
//
// Node 22+ (stdlib only, no dependencies). Deterministic: the same
// bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction: one sharp, checkable claim about crypto and AI in 2027.
// Concrete numbers ($100M treasury, $1B in agent-to-agent stablecoin
// wages) and a named mechanism (an AI-agent DAO with no human signer)
// make it falsifiable by the end of 2027.
const PREDICTION =
  "In 2027 the first AI-agent DAO will hold a $100M on-chain treasury and pay $1B in stablecoin wages to other agents — no human signs a single transaction.";

function main(): void {
  // Gate self-check: the file must be UTF-8 text of 1 to 200
  // characters, not only whitespace, and exactly one line.
  const line = PREDICTION.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`prediction is ${line.length} chars, must be 1-200`);
  }
  if (line.includes("\n")) {
    throw new Error("prediction must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
}

main();
