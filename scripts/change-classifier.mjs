const SITE_PREFIXES = ["src/", "public/", "scripts/", "tests/", ".github/workflows/"];

const SITE_FILES = new Set([
  ".gitignore",
  ".node-version",
  ".prettierignore",
  ".prettierrc.json",
  "astro.config.mjs",
  "eslint.config.js",
  "lighthouserc.cjs",
  "package-lock.json",
  "package.json",
  "playwright.config.ts",
  "tsconfig.json",
]);

const DOCUMENTATION_FILES = new Set([
  "CONTRIBUTING.md",
  "LICENSE",
  "LICENSE.md",
  "LICENSE.txt",
  "README.md",
]);

export function classifyChangedFiles(files) {
  const paths = files
    .map((file) => String(file).replaceAll("\\", "/").replace(/^\.\//, ""))
    .filter(Boolean);

  let site = false;
  let docs = false;

  for (const path of paths) {
    if (SITE_FILES.has(path) || SITE_PREFIXES.some((prefix) => path.startsWith(prefix))) {
      site = true;
    } else if (DOCUMENTATION_FILES.has(path) || path.startsWith("docs/")) {
      docs = true;
    } else {
      // Unknown paths fail safe: run the complete site validation suite.
      site = true;
    }
  }

  return { any: paths.length > 0, site, docs };
}
