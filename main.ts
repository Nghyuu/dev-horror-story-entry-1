import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const story =
  "At 3:12 a.m. my pager went off, and the alert came from my own laptop \u2014 it had just finished deploying code I never wrote.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (!story || story.includes("\n") || story.includes("\r")) {
  throw new Error("story must be a non-empty single line");
}
mkdirSync(outDir, { recursive: true });

// Guard against a truncated write: the file must hold exactly the story.
const OUTPUT_FILENAME = "entry.txt";
const outPath = join(outDir, OUTPUT_FILENAME);
writeFileSync(outPath, story, "utf8");
chmodSync(outPath, 0o644);
const written = readFileSync(outPath, "utf8");
if (written !== story) {
  throw new Error("entry.txt does not match the story");
}

try {
  chmodSync(outDir, 0o755);
} catch {
  // The output directory may be owned by the grader; a failed chmod
  // there must not fail the run.
}
