// One Sentence, One Unpopular Truth — u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// The whole contest turns on a single sentence, so the sentence is everything:
// "Nobody is addicted to their phone, they're addicted to being answered."
// It flips the familiar "phone addiction" complaint on its head. The screen
// itself is boring glass and plastic; what people actually crave is the small
// hit of being replied to, noticed, chosen. That is why the phone gets checked
// in the lift, at dinner, mid-conversation — not for the device, but for the
// answer that might be waiting on it. It says the thing people half know but
// rarely admit out loud, in plain words, and it is short enough to repeat
// from memory the next day. One sentence, 11 words, 70 characters.
//
// The program writes exactly that one sentence to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 200 characters, not only whitespace, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Nobody is addicted to their phone, they're addicted to being answered.";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer: 1-200 characters, a single
// sentence (exactly one sentence-ending mark), one line, not only whitespace.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
const chars = [...ENTRY].length;
const sentenceMarks = (ENTRY.match(/[.!?]/g) ?? []).length;
if (
  chars < 1 ||
  chars > 200 ||
  sentenceMarks !== 1 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `Entry fails the gate: ${JSON.stringify(ENTRY)} (${words} words, ${chars} chars, ${sentenceMarks} sentence marks)`,
  );
}

// The grader mounts the output directory and runs this program as an
// unprivileged user, so the directory is only ever created, never removed.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${words} words, ${chars} chars)`);
