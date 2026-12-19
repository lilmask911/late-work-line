// The funniest excuse for being late to work, delivered right on time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was not late, I arrived exactly when my motivation did — unfortunately we both missed the meeting.";

function verifyExcuse(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`excuse must be 1-280 chars, got ${text.length}`);
  }
}

verifyExcuse(EXCUSE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
// Motivation finally showed up; log its alibi for the record.
console.log(`excuse logged (${EXCUSE.length} chars)`);
console.log(EXCUSE);
