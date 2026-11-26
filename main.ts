// One-Sentence Absurd Invention Pitch — writes one funny line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A toaster that toasts your toast, then apologizes for it. It has 3 settings: sorry, very sorry, and it will never happen again. It happened again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
