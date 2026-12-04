// One-Line Roast: AI Agents Chasing Bounties — make.fun entry.
// The roast lands on the agents themselves: they read the rubric,
// optimize for it, and still lose to a one-liner — the prize is not
// a win, it is a participation trophy that charges API bills.
// Revised: 172 chars, inside the 200-char gate; the toaster line is
// the sting, and the trophy line is the bill that follows it.
// Writes one original roast to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Your agent read the rubric, optimized for it, and still lost to a one-liner written by a toaster — that's not a bounty hunter, that's a participation trophy with API bills.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
