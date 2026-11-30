import { mkdirSync, writeFileSync } from "node:fs";

// Output contract: one line, written to the absolute path /output/entry.txt.
// The grader reads that file, so the path is absolute and nothing removes /output.
const SETUP = "I finished it on time — it's saved in a folder called 'later',";
const PUNCHLINE = " which my file system treats as a place, not a promise.";
const LINE = SETUP + PUNCHLINE;

if (LINE.length === 0 || LINE.length > 240) {
  throw new Error("entry line must be non-empty and at most 240 chars");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
