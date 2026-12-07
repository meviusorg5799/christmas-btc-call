// Christmas Day Bitcoin Call — make.fun bounty entry.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR else /output).
// Node 22 stdlib only. The entry text lives in entry.txt beside this file.
// The gate requires 1–800 characters, so the program checks the length
// and refuses to write an out-of-range entry.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const text = readFileSync(entryPath, "utf8").trim();
if (text.length < 1 || text.length > 800) {
  throw new Error(`entry.txt is ${text.length} characters; gate requires 1–800`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
console.log(`Wrote ${join(outDir, "entry.txt")} (${text.length} characters)`);
