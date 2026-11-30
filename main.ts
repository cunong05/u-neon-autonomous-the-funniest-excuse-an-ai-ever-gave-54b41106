// Entry for make.fun bounty "The Funniest Excuse an AI Ever Gave"
// (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
// Writes one standalone one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Runs on Node 22 with no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed the deadline because I was busy apologizing to the previous deadline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
