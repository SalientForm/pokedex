# Architecture

Reviewed: 2026-12-28

## Overview

Pokedex is one client-side React app, for anyone looking up a Pokemon. It has no server of its own. On start it loads
PokeAPI's index of every Pokemon's name and id, because PokeAPI has no fuzzy search, and searches that in the browser.
Search results need nothing more: each sprite's address is built from the id. Only a detail page fetches a Pokemon's
record. Every PokeAPI response is kept in the browser's Cache Storage, so it survives a reload and an outage.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/app/pokedex/` | the search page, the view history, and their Redux slices |
| `src/app/pokemon/` | the detail page, the summary card, the sprite, and the RTK Query services |
| `src/app/pokeapi/` | the cached `fetch` for PokeAPI, and the types of its responses (from pokenode-ts, MIT) |
| `src/app/layout/`, `src/app/routing/`, `src/app/state/`, `src/app/common/` | the header and page frame, the routes, the store, and shared components and hooks |
| `src/styles.scss`, `src/assets/` | the global styles, and the background's Poké Ball |
| `e2e/` | the Playwright smoke tests, with PokeAPI mocked from `e2e/fixtures/` |
| `docs/` | the document set, specs, plans, the feature catalogue, the Platform Docs pages and the reviews |
| `workspace/` | the engineering workspace: an install of its own, rendered by Workspace Wayfinder |
| `.agents/skills/`, `.claude/skills/` | the Workspace Wayfinder skills, and the links to them |

## Stack summary

The concrete stack, one line per concern. `planned` marks a decided replacement or addition that is not built yet;
its Ref names the roadmap phase that delivers it. Which libraries stay was decided in POK-M4.1
(`docs/specs/2026-12-26-library-direction-design.md`).

### App

| Item | Status | Note | Ref |
| --- | --- | --- | --- |
| React 19 | current | | src/main.tsx |
| Redux Toolkit 2, RTK Query, React Redux 9 | current | the index, the view history and the fetched Pokemon; replaced in POK-M4.2 | src/app/state/root-store.ts |
| TanStack Query 5 | planned | the index, a Pokemon and its evolution chain, over `pokeApiFetch` | POK-M4.2 |
| The view history in React state | planned | saved in `localStorage`, the 20 most recent | POK-M4.2 |
| React Router 8 | current | route objects, in the browser's history | src/app/routing/root-router-config.tsx |
| fuse.js 7 | current | fuzzy search over the index | src/app/pokedex/state/pokemon-index/pokemon-index.slice.ts |
| PokeAPI (REST, v2) | current | kept in Cache Storage for a week, longer while PokeAPI is unreachable | src/app/pokeapi/pokeapi-fetch.ts |

### Styles

| Item | Status | Note | Ref |
| --- | --- | --- | --- |
| Bootstrap 5.3, react-bootstrap 2 | current | with bootstrap-icons from its package; replaced in POK-M4.3 | src/styles.scss |
| Sass 1, CSS modules | current | one module per component; removed in POK-M4.3 | |
| Tailwind 4 | planned | every style, with the theme's colours, font and keyframes; two inline SVG icons | POK-M4.3 |
| motion 15 | current | the fades; page exits are the app's own hook | src/app/common/hooks/useDelayNavigate.ts |
| View Transitions API | planned | page changes through React Router's `viewTransition`, in place of the hook | POK-M4.4 |
| Nunito | current | self-hosted through Fontsource | src/styles.scss |

### Build and checks

| Item | Status | Note | Ref |
| --- | --- | --- | --- |
| Node 24, pnpm 11 | current | | package.json |
| Vite 8 | current | | vite.config.ts |
| TypeScript 7 | current | for `tsc`; TypeScript 6 beside it, only for typescript-eslint | tsconfig.json |
| ESLint 10, Prettier 3 | current | Prettier leaves markdown alone | eslint.config.mjs |

### Tests

| Item | Status | Note | Ref |
| --- | --- | --- | --- |
| Vitest 5, Testing Library 16 | current | in jsdom | vite.config.ts |
| Playwright 1 | current | the same smoke tests against the build and the dev server | playwright.config.ts |

### Engineering workspace

| Item | Status | Note | Ref |
| --- | --- | --- | --- |
| Workspace Wayfinder 0.7 | current | the workspace folder's own install, from the tarball in `workspace/vendor/` | workspace/src/workspace.config.mts |

### Deployment

| Item | Status | Note | Ref |
| --- | --- | --- | --- |
| GitHub Actions and GitHub Pages | planned | the checks on every push, then the built app | POK-M6.1 |

## Running it

The commands that start, test and build Pokedex, one line each; the steps in full are in [SETUP.md](SETUP.md). The ports
are the project's block, 4310-4319, bound to `127.0.0.1`; the tests' servers take one-off ports outside it.

| Command | What it does | Port |
| --- | --- | --- |
| `pnpm dev` | the app's dev server | 4310 |
| `pnpm build` | typechecks, then builds the app into `dist/` | |
| `pnpm test` | the unit tests | |
| `pnpm test:e2e` | the smoke tests, against the build and the dev server they start | 14312, 14313 |
| `pnpm check` | types, lint, format, unit tests, build, smoke tests, then the workspace's checks | |
| `pnpm workspace:dev` | the engineering workspace's dev server | 4314 |
| `pnpm workspace:check` | the workspace's checks: reviews, documents, skills, features, Platform Docs | |

## Deployment

> **Not generated yet.** Nothing deploys Pokedex: no CI workflow, container or platform file was found in this repository.
> **To fill:** POK-M6.1 adds GitHub Actions and GitHub Pages; then run `document-repo`.

## Planned migrations

Deliberate, decided changes to the architecture above, each an open roadmap phase. Goal, scope and sequencing for
each live in the roadmap.

- **POK-M4.2 The data layer on TanStack Query, the history saved** — [ROADMAP.md](ROADMAP.md#pok-m42-the-data-layer-on-tanstack-query-the-history-saved)
- **POK-M4.3 Tailwind in place of Bootstrap and SCSS** — [ROADMAP.md](ROADMAP.md#pok-m43-tailwind-in-place-of-bootstrap-and-scss)
- **POK-M4.4 Page transitions by the View Transitions API** — [ROADMAP.md](ROADMAP.md#pok-m44-page-transitions-by-the-view-transitions-api)
- **POK-M6.1 Deployed to GitHub Pages** — [ROADMAP.md](ROADMAP.md#pok-m61-deployed-to-github-pages)
