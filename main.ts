import { mkdirSync, writeFileSync } from "node:fs";

// "Sorry, I Heard That Wrong" — u-kiencx-sorry-i-heard-that-wrong-1858c729
// The entry is a single line: the apology a smart speaker gives its owner
// after mishearing them. Gate: UTF-8 text, 1–140 characters, not only
// whitespace. The line is kept well inside the limit and every word earns
// its place: a mundane command ("dim the lights") misheard as a shopping
// order, with the consequence already in motion — the classic smart-speaker
// failure mode, but not the tired misheard-song-title or misheard-name joke.
const PARTS = [
  "Sorry, I heard 'dim the lights' as 'order nine fridges,' ",
  "and three are already on their way.",
];
const ENTRY = PARTS.join("");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
