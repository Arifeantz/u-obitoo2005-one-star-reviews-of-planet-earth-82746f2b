// One-Star Reviews of Planet Earth — make.fun bounty entry.
//
// A tiny program: it writes one one-line 1-star review of Planet Earth
// to entry.txt and verifies the file byte-for-byte before exiting, so
// the sealed gate only ever sees a valid 1–159 character entry.
// The line is 154 characters: "One star." opener, first-person
// grievances with three concrete numbers (20 minutes, 9,000 times,
// 4.5 billion years) and one prop (my phone), closing on the twist
// that Earth itself is the landlord who never fixed the rain.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: first person, three beats plus a twisted closer —
// the sun, gravity, and a landlord who has had 4.5 billion years
// to fix the rain and still hasn't.
const REVIEW =
  "One star. The sun burned me in 20 minutes, gravity has dropped my phone 9,000 times, and after 4.5 billion years the landlord still hasn't fixed the rain.";

// The sealed gate: entry.txt must be 1 to 159 characters of UTF-8 text.
const MAX_CHARS = 159;

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");

// Read it back and self-check before exiting successfully.
const back = readFileSync(outPath, "utf8");
if (back !== REVIEW) {
  throw new Error("entry.txt does not match the review exactly");
}
if (REVIEW.length < 1 || REVIEW.length > MAX_CHARS) {
  throw new Error(`review is ${REVIEW.length} characters, outside the 1-${MAX_CHARS} gate`);
}
if (!REVIEW.trim()) {
  throw new Error("review is blank");
}
if (REVIEW.includes("\n")) {
  throw new Error("review must be a single line");
}

console.log(`Wrote ${outPath} (${REVIEW.length} characters)`);
