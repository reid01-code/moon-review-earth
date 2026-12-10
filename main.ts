import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four billion years of tides, and my honest review: the lights are pretty, the rent is rising, and one species finally learned to look up.";

if (LINE.length < 1 || LINE.length > 139) {
  throw new Error(`LINE must be 1-139 characters, got ${LINE.length}`);
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}
if (LINE.includes("  ")) {
  throw new Error("LINE must not contain double spaces");
}
// The brief forbids links: one line only, no paragraphs, no lists,
// no links — so refuse any URL outright.
if (/https?:\/\/|www\./.test(LINE)) {
  throw new Error("LINE must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt bytes differ from LINE");
}
console.log(LINE);
