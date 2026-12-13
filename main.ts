// Wallet Yelp Review — make.fun entry
// "Your Wallet's One-Line Yelp Review of Your Spending"
// Writes one Yelp-style line, in the wallet's own voice, to /output/entry.txt.
// Gate: UTF-8 text of 1-199 characters, not only white space, one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

// v1: one-off 2am impulse buy. Sharp, but no recurring small spend and no
// forgotten subscription, which the brief asks for by name.
const ENTRY =
  "★☆☆☆☆ He bought a $38 phone case at 2:14am for the phone already in his hand, then tipped the delivery rider more than the noodles cost. Fast service; the customer is the leak.";

function checkEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkEntry(ENTRY);

// The output folder may be a mounted volume: create it if missing, never
// delete or recreate it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Byte-for-byte read-back: what the grader reads must be exactly ENTRY,
// with no trailing newline splitting the line.
const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt (verified)`);
