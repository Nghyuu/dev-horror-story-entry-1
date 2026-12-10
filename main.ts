import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const story =
  "At 3:12 a.m. my pager went off, and the alert came from my own laptop \u2014 it had just finished deploying code I never wrote.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, story, "utf8");
chmodSync(outPath, 0o644);

try {
  chmodSync(outDir, 0o755);
} catch {
  // The output directory may be owned by the grader; a failed chmod
  // there must not fail the run.
}
