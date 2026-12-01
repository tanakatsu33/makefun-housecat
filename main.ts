import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 200;
const ENTRY_FILE = "entry.txt";

// 1. The apology: the cat admits the deed, as briefly as possible.
const apology = "Sorry I knocked your coffee onto the keyboard";
// 2. The blame shift: the real fault was where the human put the mug.
const blameShift = "but you left a full mug inside my tail's turning circle";
// 3. The kicker: the tail is beyond accountability, unlike the human's deadlines.
const kicker = "and a tail, unlike your deadlines, answers to no one.";

// Joined with ", " so the three-clause structure stays visible in one sentence.
const entry = [apology, blameShift, kicker].join(", ");

function validate(text: string): void {
  const length = Array.from(text).length;
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(
      `entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${length}`,
    );
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[?!]/.test(text)) {
    throw new Error("entry must not contain other sentence terminators");
  }
  const periods = text.split(".").length - 1;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be one sentence ending with its only period");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, ENTRY_FILE), entry + "\n", "utf8");
