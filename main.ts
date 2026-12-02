// Entry for "The Worst Excuse for Replying k to a Three-Paragraph Message"
// (make.fun competition u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707).
//
// Writes exactly one line — the excuse — to /output/entry.txt, the file the
// program/v1 harness grades. Standard library only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I read all three paragraphs twice and typed a reply even longer, then deleted it word by word until only the k was brave enough to stay.";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 280 characters,
// a single line, not only white space. Fail loudly instead of writing an
// entry the gate would refuse.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(`entry violates the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
