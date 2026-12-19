# Assess Features: Pokedex

This repository's rules for the skill, from its first run on 2026-12-19.

| Setting | Proposed | From |
| --- | --- | --- |
| `areas.features.tests.include` | `["e2e/**/*.{test,spec}.{ts,tsx,js,jsx,mts,mjs}","**/*.{test,spec}.{ts,tsx,js,jsx,mts,mjs}"]` | playwright.config.ts, vite.config.ts |
| `areas.features.sourceRoots` | `["src"]` | each package's src directory |
| `areas.features.directory` | `"docs/features"` | the kit's default: one markdown file per feature |
| `productRoutes` | `"workspace/src/product-routes.json"` | the hooks file's productRoutes (src/app/routing/root-router-config.tsx) |

| Setting | Value | Why |
| --- | --- | --- |
| `tests.include` | `e2e/**/*.spec.ts`, `src/**/*.spec.{ts,tsx}` | the proposal's `**` would also walk the checkouts in `.worktrees/` |
| `sourceRoots` | `src/app/pokedex`, `src/app/pokemon`, `src/app/common` | the rest is the app's frame (start-up, layout, routing, store), which no feature owns, and PokeAPI's copied types |
| `tests.infrastructure` | `src/app/app.spec.tsx`, `src/app/layout/**` | the tests of that frame |
| `coverage` | unset | no test config writes a `json-summary` report |

- **Routes** are React Router route objects, read by the hooks file's own `pagePaths`; the kit's reader is TanStack
  Router's. Redirects and layouts are not routes here.
- **`src/app/pokemon/state/evolution-chain/evolution-chain.service.ts`** stays unclaimed until POK-M5.2 uses it.
- **Every Playwright test carries a `@feature:<id>` tag.**
