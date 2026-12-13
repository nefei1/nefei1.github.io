# ADR 0001: Astro static site with React islands

- **Status:** Accepted
- **Date:** 2026-12-13

## Context

The portfolio is an editorial, multi-page website with two project case studies. It must be hosted on GitHub Pages, remain usable without client-side JavaScript, expose indexable content, and keep the initial JavaScript payload small. A small number of visual or navigation interactions may benefit from client-side behavior.

## Decision

Use Astro 7 in static output mode as the routing, content, and rendering layer. Store project case studies as validated MDX entries in Astro Content Collections. Use React 19 only for independently hydrated interactive islands; the initial hero illustration is the first such island. Use Tailwind CSS 4 through its Vite plugin, with semantic CSS tokens for the bespoke visual system.

The generated site is published as a static dist artifact by GitHub Actions. Only a successful workflow on main may deploy to the GitHub Pages environment.

## Alternatives considered

- **Plain HTML/CSS/JavaScript:** rejected because typed MDX content collections, multiple case-study routes, and shared layout components justify a component-based static framework.
- **React SPA with Vite:** rejected because it would move mostly static editorial content behind a client-rendered application shell and hydrate more than necessary.
- **Next.js:** rejected because no server runtime, server actions, or dynamic data layer is required; static export would add capabilities and constraints that do not improve this use case.
- **Astro without React:** viable, but the approved visual direction includes a small Motion-powered hero interaction. React is limited to that island rather than used as the page rendering model.

## Consequences

- Case-study prose is rendered to HTML at build time and remains available without JavaScript.
- The build has no runtime API, database, or server adapter requirement.
- Content schema and static route generation become build-time quality gates.
- React and Motion are included in the dependency graph but must remain outside routes that do not hydrate an island.
- The CI pipeline must test the actual static output, not only Astro's development server.
- GitHub Pages configuration remains an external repository setting and must be verified separately from the workflow definition.

## References

- https://docs.astro.build/en/guides/content-collections/
- https://docs.astro.build/en/guides/integrations-guide/react/
- https://docs.astro.build/en/guides/deploy/github/


## CI execution environment and change classification

The CI pipeline uses GitHub-hosted Ubuntu 24.04 runners rather than a project-specific Docker image. This is a deliberate trade-off for this static-only site: the toolchain is controlled by the exact Node.js version, committed npm lockfile, pinned Playwright package/browser revisions, and pinned GitHub Actions. Playwright installs the matching browser binaries and their system dependencies through its supported installer. The project has no database, emulator, privileged operation, or long-running service that would benefit from a custom container image. Reconsider a dedicated CI image if the site gains service-backed integration tests or repeated environment setup becomes a measurable bottleneck.

A lightweight path classifier keeps documentation-only changes from paying for the production build, browser matrix, and Lighthouse runs. Unknown paths fail safe to the full site suite. The workflow ends with a stable CI result job that verifies every check expected for the classified change actually succeeded; skipped jobs are accepted only when the classifier says they are not applicable.
