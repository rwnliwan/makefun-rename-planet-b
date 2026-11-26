// Entry for "Rename the Planet" (make.fun, program/v1).
// The program writes one line to /output/entry.txt:
// a funny new name for a planet plus the why, in the same breath.
// Gate: 1-200 UTF-8 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Rename Mars 'The Plot Twist': the red planet, but its sunsets are blue.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters; gate needs 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${chars} characters to ${OUT_PATH}`);
  console.log(ENTRY);
}

main();
