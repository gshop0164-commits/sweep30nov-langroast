// One-Line Language Roast — TypeScript entry.
// Writes a single roast line (<= 160 chars) to /output/entry.txt.
//
// The roast: TypeScript is JavaScript with a 400-page prenup, and `any`
// is the clause that lets it cheat on you in production.
// It names the language up front, lands the punch in the last few words,
// and leans on a quirk every TypeScript dev recognises on sight: `any`
// quietly opts out of the very type safety TypeScript exists to enforce.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROAST =
  "TypeScript is JavaScript with a 400-page prenup, and `any` is the clause that lets it cheat on you in production.";

const MAX_CHARS = 160;

function main(): void {
  const line = ROAST.trim();
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`Roast must be 1-${MAX_CHARS} characters, got ${line.length}.`);
  }
  if (line.includes("\n")) {
    throw new Error("Roast must be a single line.");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  // Round-trip check: guard against a partial write leaving a stale entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line + "\n") {
    throw new Error("Round-trip check failed: /output/entry.txt does not match the roast.");
  }
  console.log(`Wrote ${line.length}-char roast to /output/entry.txt`);
}

main();
