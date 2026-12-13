# Kepp — Developer Portfolio

A dark, technical-editorial portfolio for two public projects: **Shinu OS**, an experimental x86_64 operating system, and **Who am I?**, a multiplayer Telegram game bot.

## Stack

- Astro 7 static site generation
- TypeScript and responsive CSS with Tailwind CSS 4
- React integration for future interactive islands
- MDX-ready content architecture and sitemap generation
- Playwright and axe-core for browser and accessibility testing
- GitHub Actions and GitHub Pages

## Requirements

- Node.js 24+
- npm 10+

## Development

```bash
npm install
npm run dev
npm run build
```

## Publishing

Pull requests targeting `main` are validation-only. A successful push to `main` is intended to publish the static output to GitHub Pages through GitHub Actions. Configure **Settings → Pages → Build and deployment → Source → GitHub Actions** and restrict the `github-pages` environment to `main`.

Project descriptions intentionally distinguish experimental work from completed capabilities and are based on the public project repositories.
