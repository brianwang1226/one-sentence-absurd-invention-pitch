// Entry generator for the absurd-invention pitch competition.
// The program validates the single sentence, then saves it as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A toaster that toasts your toast, then apologizes for it. It has 3 settings: sorry, very sorry, and it will never happen again. It happened again.";

function checkSentence(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 220) {
    throw new Error(`Sentence must be 1-220 characters long, but it is ${chars}.`);
  }
  const lines = text.split(/\r\n|\r|\n/);
  if (lines.length !== 1) {
    throw new Error("Sentence must fit on one line.");
  }
}

checkSentence(line);

// The toaster's three settings escalate the apology; the punchline is
// that the promise in the third setting is broken in the very next breath.
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetFile = join(targetDir, "entry.txt");
mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, { encoding: "utf8" });
