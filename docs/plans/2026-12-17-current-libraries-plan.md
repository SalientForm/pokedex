---
state: implemented
evidence: Merged to main as 313c619 (2026-12-17); owner's UAT passed on 2026-12-17.
summary: >
  The order of work for POK-M1.1 and POK-M1.2 on branch chore/pok-m1-up-to-date: toolchain first (pnpm, no Nx),
  then the libraries in dependency order with the checks run after each step, then Playwright, then the port block
  and hub registration, then UAT.
spec: docs/specs/2026-12-17-current-libraries-design.md
---

# Current libraries and toolchain: plan

**Milestone:** POK-M1.1

Spec: `docs/specs/2026-12-17-current-libraries-design.md`. Branch `chore/pok-m1-up-to-date`, worktree
`.worktrees/m1`. One commit per step, so a step that breaks something can be bisected. The checks, run after every
step from step 3 on: `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.

## Steps

1. **Docs.** This plan, the spec and `docs/ROADMAP.md`. `.gitignore` ignores `/.worktrees/`.
2. **pnpm, Node 24, no Nx.** Delete `package-lock.json`, `nx.json`, `project.json`, `e2e/` (Cypress) and the `reload`
   script. Remove the `@nx/*`, `nx`, `@swc/*`, `cypress`, `eslint-plugin-cypress`, `uuid`, `vite-tsconfig-paths` and
   `vite-plugin-eslint` packages. Add `packageManager`, `engines`, `"type": "module"` and the scripts (spec D2).
   `vite.config.ts` drops the Nx `cacheDir` and the tsconfig-paths plugin, and moves the server to 4310 on
   `127.0.0.1`. `pnpm install`, then the app serves as before on the old libraries (check by hand).
3. **TypeScript 7 and the tsconfig** (D5), with the Vite 8, plugin-react 6, Vitest 5, coverage-v8, jsdom and Testing
   Library upgrades, since the test config and the tsconfig change together. Fix what they break.
4. **React 19** (react, react-dom, types, react-redux 9) and the `useRef` and `main.tsx` fixes.
5. **Redux Toolkit 2**, with the deep import, `EntityState` and `enhancers` fixes.
6. **React Router 8**, with `react-router-dom` removed and the blocker imports fixed. Hand-check the delayed exit.
7. **motion, fuse.js 7, Bootstrap 5.3, react-bootstrap 2.10, bootstrap-icons 1.13** (from the package, not the CDN),
   and **sass**.
8. **ESLint 10 flat config and Prettier 3** (D6, D7). The reformat goes in a commit of its own.
9. **Playwright smoke tests** (D3) with PokeAPI fixtures, on the one-off port 14312.
10. **Port block and hub** (POK-M1.2, D8, D9). Reserve the block with `workspace-hub-port-allocate`, write
    `workspace-hub.json`, run `pnpm scan` in Zirlyn, and serve this worktree on 4310 through the hub.
11. **README.** Setup, scripts and ports (the full document set comes with POK-M3.1).
12. **UAT** by the owner, with the spec's checklist. Fix what it finds, then merge to `main` and point the hub back at
    the main checkout.

## Log

What the steps found that the spec did not expect.

- **2026-12-17, one install instead of steps 2 to 7.** Every library was installed at its current version at once,
  then the code was fixed. The commits still follow the steps: toolchain (`650df09`), source (`7efce59`), tests
  (`cde64f4`), Prettier (`3abd4fe`), Playwright (`605e2df`).
- **Baseline.** On `main` with its own lockfile, 5 of 20 unit tests failed and typecheck and build passed. The specs
  were never typechecked (Nx's `tsconfig.app.json` excluded them). Two had props their components no longer take.
- **pnpm's release-age check** held sass at 1.109 (2.0 was a day old) and react-router at 8.5.4.
- **typescript-eslint does not support TypeScript 7** (it refuses to load). It now runs beside it on the 6.0 API (spec
  D5).
- **eslint-plugin-jsx-a11y** has no release for ESLint 10, so it is dropped (spec D6).
- **Markdown is out of Prettier.** Prettier 3 pads markdown tables. The docs keep the Workspace Wayfinder layout.
- **The hub reads only the main checkout**, and manifests are ignored globally. So `main` took the port change first
  (`945ea83`, merged into the branch), and the manifest is a local file (spec D9).
- **Vite 8 locks a checkout to one dev server.** With the hub serving the worktree on 4310, the smoke tests' dev
  target on 14313 would not start until it was given `--bypass-lock`.
- **Live check.** The app served by the hub on 4310 against the real PokeAPI: search, Eevee to Vaporeon by next, back
  to search, with no console errors or warnings. The bundle is 562 kB (185 kB gzip), up from 450 kB (148 kB) with React
  19 and motion; Vite warns above 500 kB. Code splitting goes to POK-M2.1.
