// One Word Monday — make.fun bounty entry (u-aldy998-one-word-monday-5ee29a92)
//
// The entry is a single word that sums up Monday. "Unpaused": the weekend
// was paused, Monday hits play again. Fresh, warm, instantly recognizable,
// and it works entirely on its own.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-16 characters, not only
// whitespace. This program writes exactly that, deterministically.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Unpaused";

// Read the written file back and assert it is exactly the entry and that
// the gate holds: UTF-8 text, 1-16 characters, not only whitespace, and a
// single word (no spaces, no newlines).
function verifyWritten(target: string): void {
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error(`entry mismatch: wrote ${JSON.stringify(written)}`);
  }
  if (written.length < 1 || written.length > 16) {
    throw new Error(`gate length failed: ${written.length} chars`);
  }
  if (written.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (/\s/.test(written)) {
    throw new Error("gate failed: entry is not a single word");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  verifyWritten(target);
}

main();
