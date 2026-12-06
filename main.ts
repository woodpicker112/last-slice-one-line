// Last Slice, One Line — make.fun entry
//
// Writes the entry (one line, at most 140 characters, in the voice of
// the last slice of pizza left in the box that nobody took) to
// /output/entry.txt, where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I watched the fridge light go out three times tonight, and still nobody came back for me — I am the pizza equivalent of a read receipt.";

// The gate only accepts 1-140 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry must be 1-140 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
