import { mkdirSync, writeFileSync } from "node:fs";

// The Sol-designed entry: one sentence, exactly 90 characters.
const LINE =
  "We call it staying informed because admitting we spent an hour getting angry sounds worse.";

// Guard the gate before writing: exactly one sentence, 90 chars,
// no embedded newline, and inside the 1-200 character gate.
if (LINE.length !== 90) {
  throw new Error(`entry must be 90 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
const sentenceEnders = (LINE.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// Create /output if needed; never remove it (grader filesystem is read-only there).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", { encoding: "utf8" });
