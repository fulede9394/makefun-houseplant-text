// The fern by the window finally gets a phone.
// One dry week later, this is the text it sends.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dryDays = 7;

const grievances: string[] = [
  `Day ${dryDays} without water.`,
  "I've updated my will, named the spider my heir,",
  "and the cactus has agreed to testify.",
];

function composeText(parts: string[]): string {
  return parts.join(" ");
}

const message = composeText(grievances);

if (message.length < 1 || message.length > 160) {
  throw new Error(`entry length ${message.length} outside 1..160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message + "\n", "utf8");
console.log(`${message.length} chars written`);
