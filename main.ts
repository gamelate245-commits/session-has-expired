// Your Session Has Expired: The One-Line Version That Hurts — main.ts
// (Node 22, stdlib only). Writes one line to /output/entry.txt: the
// "your session has expired, please log in again" notice, rewritten to
// hurt funny. The setup offers false comfort ("everything you wrote is
// still here") and the punchline lands on the final words: it is only
// safe in the parallel universe where you pressed save.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired. Please log in again. Everything you wrote is still here — in the parallel universe where you pressed save.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check (mirrors the bounty gate): the entry must be 1-199 chars of
// non-whitespace UTF-8 text, a single line, with no leading or trailing
// padding. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  LINE.trim().length === 0 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n")
) {
  throw new Error(`Entry fails the 1-199 char gate: ${LINE.length} chars`);
}
const payload = LINE + "\n";
writeFileSync(`${outDir}/entry.txt`, payload, "utf8");
// Read back and confirm the file round-trips byte-identical: a partial or
// mangled write must fail here, never silently reach the judge.
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== payload) {
  throw new Error("entry.txt did not round-trip byte-identical");
}
console.log(`Wrote ${LINE.length} chars to ${outDir}/entry.txt`);
