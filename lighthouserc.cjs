module.exports = {
  ci: {
    collect: {
      startServerCommand: "npx http-server dist -p 4173 -c-1",
      startServerReadyPattern: "Available on:",
      url: [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/work/shinu-os/",
        "http://127.0.0.1:4173/work/whoami/",
      ],
      numberOfRuns: 3,
      settings: {
        preset: "desktop",
        onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
      reportFilenamePattern: "%PATHNAME%-%DATETIME%-report.%EXTENSION%",
    },
  },
};
