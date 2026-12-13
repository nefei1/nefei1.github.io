import { readFile } from "node:fs/promises";
import { classifyChangedFiles } from "./change-classifier.mjs";

const input = await readFile(0, "utf8");
const result = classifyChangedFiles(input.split(/\r?\n/));

for (const [key, value] of Object.entries(result)) {
  process.stdout.write(key + "=" + String(value) + "\n");
}