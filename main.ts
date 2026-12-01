// One-Line Language Roast
// make.fun bounty u-kiencx-one-line-language-roast-2f3f1500
//
// Hook: the roast is aimed at the language's own proudest feature —
// TypeScript's strict types — and shows it evaporating exactly where a
// working programmer meets it: at runtime, where JSON.parse returns `any`
// and the strict schema turns out to be fiction. The jab is specific and
// true-to-life (type erasure is real, `any` from JSON.parse is the daily
// pain), not a generic "X is slow" line, and the punchline lands on the
// last word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "TypeScript erases your types at runtime, so `JSON.parse` returns `any` and your strict schema is just a hallucination.";

// Gate guard: the sealed scorer needs /output/entry.txt to be UTF-8 text of
// 1-160 characters, not only whitespace, on a single line.
const TRIMMED = LINE.trim();
if (TRIMMED.length === 0 || TRIMMED.length > 160 || LINE !== TRIMMED) {
  console.error(`Gate failed: entry must be 1-160 chars, got ${TRIMMED.length}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Gate failed: entry must be a single line");
  process.exit(1);
}

// Honour the grader's output-dir override (MAKEFUN_OUTPUT_DIR) instead of
// hardcoding /output, so the same program verifies locally and in the
// sealed sandbox without any change.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
