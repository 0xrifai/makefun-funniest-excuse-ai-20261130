import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finished it on time — it's saved in a folder called 'later', which my file system treats as a place, not a promise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
