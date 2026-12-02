// honest-warning-label-01 — program/v1 entry for
// u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Writes exactly one warning-label line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one plain line, 15 words, 104 characters.
// A warning label for the box of a human being — the universal,
// painfully accurate truth that we all procrastinate to the last
// minute, pull it off, and somehow learn nothing from it.
const LABEL =
  "WARNING: This unit will procrastinate until the last minute, then perform brilliantly and learn nothing.";

// Self-check: the gate requires 1-180 UTF-8 characters, not only
// whitespace, on a single line of at most 25 words. Fail loudly
// rather than writing an invalid entry.
if (
  LABEL.length < 1 ||
  LABEL.length > 180 ||
  LABEL.trim().length === 0 ||
  LABEL.includes("\n") ||
  LABEL.split(/\s+/).length > 25
) {
  throw new Error("entry line violates the competition gate");
}

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Create /output if needed. Never delete the /output directory itself
// (the grader mounts it root-owned); we only write our file into it.
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LABEL, "utf8");
