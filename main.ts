import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line = "By December 2027, Bitcoin will print $250,000, gold will clear $5,000, and the only investor who timed both perfectly will be an AI testifying before Congress.";

if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error("entry line outside the 1-200 character gate");
}

process.umask(0o022);
const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
