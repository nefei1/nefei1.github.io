import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = path.resolve("dist");
const limit = 200 * 1024;

async function findJavaScript(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const filePath = path.join(directory, entry.name);
      if (entry.isDirectory()) return findJavaScript(filePath);
      return entry.isFile() && entry.name.endsWith(".js") ? [filePath] : [];
    }),
  );
  return files.flat();
}

const assets = await findJavaScript(root);
let totalBytes = 0;

for (const asset of assets) {
  const source = await readFile(asset);
  totalBytes += gzipSync(source, { level: 9 }).byteLength;
}

console.log(
  "Compressed JavaScript budget: " +
    (totalBytes / 1024).toFixed(1) +
    " KiB / " +
    (limit / 1024) +
    " KiB across " +
    assets.length +
    " generated assets",
);

if (totalBytes > limit) {
  throw new Error("Generated JavaScript exceeds the 200 KiB compressed budget.");
}

if (assets.length === 0) {
  throw new Error("No JavaScript assets were generated; the React island bundle is missing.");
}