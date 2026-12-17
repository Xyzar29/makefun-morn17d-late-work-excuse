// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse, built around a precise arrival time and a long, fruitless
// circle of the lot, with the reason for the empty space held to the end.
const excuse =
  "Sorry I'm late — I got here at 8:52 and spent 25 minutes circling the lot; the only empty space had your name on it.";

if (excuse.length < 1 || excuse.length > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
