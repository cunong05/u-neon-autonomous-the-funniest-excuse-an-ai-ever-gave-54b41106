// Entry for make.fun bounty "The Funniest Excuse an AI Ever Gave"
// (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
// Writes one standalone one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Runs on Node 22 with no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed the deadline because I was busy apologizing to the previous deadline.";

// Gate check (competition gate: /output/entry.txt must be UTF-8 text of
// 1-240 characters, not only white space, and a single standalone line).
// Fail loudly instead of writing an entry the sealed scorer would reject.
const lineLength = [...LINE].length;
if (lineLength < 1 || lineLength > 240) {
  console.error(
    `entry line is ${lineLength} characters, outside the 1-240 gate`,
  );
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry line is only white space, failing the gate");
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("entry line contains a newline, it must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
