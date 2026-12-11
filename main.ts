import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const entry: string =
  "By end-2027, at least one Bitcoin payment will be signed agent-to-agent with no human in the loop, and the first fight over it will be about tax, not trust.";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

console.log(entry.length);