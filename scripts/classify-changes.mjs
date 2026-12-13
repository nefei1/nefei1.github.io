import { classifyChangedFiles } from "./change-classifier.mjs";

let input = "";
for await (const chunk of process.stdin) {
  input += chunk;
}

const result = classifyChangedFiles(input.split(/\r?\n/));

for (const [key, value] of Object.entries(result)) {
  process.stdout.write(key + "=" + String(value) + "\n");
}
