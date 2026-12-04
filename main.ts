import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE: string = "Crypto's last day ended not with a crash, but with a shrug: the charts flatlined, the miners kept digging, and the blockchain never got the memo.";

const baseDir: string = dirname(fileURLToPath(import.meta.url));
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
