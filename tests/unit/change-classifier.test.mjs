import assert from "node:assert/strict";
import test from "node:test";
import { classifyChangedFiles } from "../../scripts/change-classifier.mjs";

test("site source and configuration changes run the complete suite", () => {
  for (const path of [
    "src/pages/index.astro",
    "public/robots.txt",
    "scripts/generate-social-images.mjs",
    "tests/e2e/site.spec.ts",
    ".github/workflows/ci-cd.yml",
    "package-lock.json",
    ".node-version",
  ]) {
    assert.deepEqual(classifyChangedFiles([path]), { any: true, site: true, docs: false }, path);
  }
});

test("documentation-only changes run formatting without rebuilding the site", () => {
  assert.deepEqual(
    classifyChangedFiles(["README.md", "docs/architecture/decisions/0001.md", "LICENSE"]),
    { any: true, site: false, docs: true },
  );
});

test("mixed documentation and source changes run both scopes", () => {
  assert.deepEqual(classifyChangedFiles(["README.md", "src/content/projects/shinu-os.mdx"]), {
    any: true,
    site: true,
    docs: true,
  });
});

test("unknown paths fail safe to the complete site suite", () => {
  assert.deepEqual(classifyChangedFiles(["new-root-config.toml"]), {
    any: true,
    site: true,
    docs: false,
  });
});

test("empty change sets skip downstream work", () => {
  assert.deepEqual(classifyChangedFiles([]), { any: false, site: false, docs: false });
});

test("normalizes separators and leading dot-slash prefixes", () => {
  assert.deepEqual(classifyChangedFiles(["./docs\\architecture\\adr.md"]), {
    any: true,
    site: false,
    docs: true,
  });
});
