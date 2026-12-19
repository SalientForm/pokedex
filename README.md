# Pokedex

A Pokedex in the browser: fuzzy search over every Pokemon, a detail page with previous and next, a view history, and
animated transitions. It reads [PokeAPI](https://pokeapi.co/) directly and has no server of its own.

What comes next is in [docs/ROADMAP.md](docs/ROADMAP.md), and every other document is listed in
[docs/ABOUT.md](docs/ABOUT.md). The engineering workspace shows them all in the browser: `pnpm workspace:install` once, then
`pnpm workspace:dev` (http://127.0.0.1:4314).

## Requirements

- Node 24 or later, and pnpm 11.5 (`packageManager` in `package.json`; `corepack enable pnpm` provides it)
- Chromium for the smoke tests, once: `pnpm exec playwright install chromium-headless-shell`

## Setup and run

```bash
pnpm install
pnpm dev            # http://127.0.0.1:4310
```

On Lean, the dev server runs under the Zirlyn workspace hub (`hub start pokedex web`), reached at
`https://lean.tail4b6ff1.ts.net:4310`. To try a branch, serve its worktree on the same port:
`pnpm -C ~/projects/salientform/zirlyn hub start pokedex web --checkout "$PWD/.worktrees/<name>"`.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server on 127.0.0.1:4310 |
| `pnpm build` | typecheck, then the production build into `dist/` |
| `pnpm typecheck` | `tsc -b` (TypeScript 7) |
| `pnpm lint` | ESLint 10 (typescript-eslint runs on the TypeScript 6 API beside it) |
| `pnpm format` / `format:check` | Prettier 3 (markdown is left out) |
| `pnpm test` / `test:watch` / `test:coverage` | the unit tests (Vitest 5, jsdom) |
| `pnpm test:e2e` | Playwright smoke tests against the build (port 14312) and the dev server (14313), with PokeAPI mocked from `e2e/fixtures` |
| `pnpm check` | all of the above, then `pnpm workspace:check` (needs `pnpm workspace:install` once) |
| `pnpm workspace:dev` / `workspace:check` / `workspace:sync` | the engineering workspace: its dev server on 4314, its checks, and its app and skills rendered again |

## Ports

The project's block is 4310-4319: 4310 is the dev server, and 4314 the engineering workspace. The
smoke tests' servers take one-off ports outside the block, 14312 and 14313.

## Stack

React 19, Redux Toolkit 2 with RTK Query, React Router 8, motion, react-bootstrap with Bootstrap 5.3 and Sass, and
fuse.js for fuzzy search. Built with Vite 8. The full index of Pokemon is loaded up front, because PokeAPI has no
fuzzy search. PokeAPI responses are kept in the browser's Cache Storage for a week, and longer while PokeAPI cannot be
reached (`src/app/pokeapi/pokeapi-fetch.ts`); to start fresh, clear the site's data. Styles are CSS modules.

## Licence

MIT ([LICENSE](LICENSE)), for the app. The Workspace Wayfinder tarball in `workspace/vendor/`, the app it renders in
`workspace/` and its skills in `.agents/skills/` are proprietary to SalientForm, and the MIT licence does not cover them.
