// Last Cookie Excuse: a one-line comedy bout (120 characters max).
//
// Variants weighed: the cookie "looked lonely" (stock), Santa/reindeer
// fairness (cute, slow), eating the evidence before it told Grandma
// (good, but the wink setup eats characters), quality-control volunteer
// (familiar), and this one. "Promoted it to a memory" reframes the
// theft as an honour, the brother supplies the motive every sibling
// recognises, and the excuse lands in one breath, nothing spare.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't eat the last cookie—I promoted it to a memory before my brother could get to it.";

// The gate: one line, 1 to 120 characters, family-friendly plain English.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.length < 1 || entry.length > 120) {
    throw new Error(`entry is ${entry.length} chars; the limit is 120`);
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
