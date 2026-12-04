import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE: string = "Crypto's last day ended not with a crash, but with a shrug: the charts flatlined, the miners kept digging, and the blockchain never got the memo.";

const baseDir: string = dirname(fileURLToPath(import.meta.url));
const rawOutputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir: string = isAbsolute(rawOutputDir) ? rawOutputDir : resolve(baseDir, rawOutputDir);
const outputPath: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

const readBack: string = readFileSync(outputPath, "utf8");
if (readBack !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not match the headline line.");
}
if (readBack.length < 1 || readBack.length > 200) {
  throw new Error(`Read-back length ${readBack.length} is outside the 1 to 200 character limit.`);
}
console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
console.log(`Validated entry.txt: ${readBack.length} characters, matches the headline line.`);
