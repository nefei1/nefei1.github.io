# Kepp — Developer Portfolio

A dark, technical-editorial portfolio presenting two public projects: **Shinu OS**, an experimental x86-64 operating system, and **Who am I?**, a multiplayer Telegram game bot.

Target URL: [https://nefei1.github.io/](https://nefei1.github.io/) — published from main after review and merge.

## Stack

- Astro 7 static site generation and Astro Content Collections
- TypeScript strict mode, React 19 islands, and Motion
- Tailwind CSS 4 through the Vite plugin, with a semantic CSS token system
- Locally hosted Inter, Space Grotesk, and JetBrains Mono fonts
- Sharp-generated 1200 × 630 Open Graph cards and touch icon
- Playwright across Chromium, Firefox, WebKit, and mobile Chromium
- axe-core accessibility checks and Lighthouse CI budgets
- GitHub Actions and GitHub Pages

## Requirements

- Node.js 24.22.3
- npm 11.19.1 (bundled with the pinned Node.js release)+

## Local development

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run format:check
npm run lint
npm run test:workflow
npm run check
npm run build
npx playwright install --with-deps chromium firefox webkit
npm test
npm run lighthouse
```

The browser and Lighthouse suites run against the built static output, not Astro's development server. Lighthouse reports are written to .lighthouseci/ and are not uploaded to a public report service.

## Content

Project case studies live in src/content/projects/ as MDX. Their frontmatter is validated by src/content.config.ts. Add or edit entries there; the collection generates the project detail routes.

The portfolio intentionally features only Shinu OS and Who am I?. Descriptions distinguish experimental work from documented capabilities and link to the public source repositories for current implementation details.

Social preview images and the Apple touch icon are generated during the production build from version-controlled SVG markup in scripts/generate-social-images.mjs.

## Publishing

Pull requests targeting main run formatting and workflow-classifier tests. Changes to site source, assets, dependencies, build configuration, tests, or CI run the full lint, Astro/TypeScript checks, production build, cross-browser tests, accessibility scans, and Lighthouse CI. Documentation-only changes skip the site build and browser suites. Pull requests never deploy.

A push to main runs the same checks and deploys the Pages artifact only after all jobs pass. Manual workflow runs from non-main branches are validation-only.

Configure **Settings → Pages → Build and deployment → Source → GitHub Actions** and restrict the github-pages environment to the main branch. The workflow itself cannot change those repository settings.

## Architecture

The accepted static-first rendering decision is recorded in [ADR 0001](docs/architecture/decisions/0001-astro-static-site-with-react-islands.md).
