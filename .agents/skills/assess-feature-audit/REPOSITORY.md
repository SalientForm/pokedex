# Assess Feature Audit: Pokedex

This repository's rules for the skill, from its first run on 2026-12-19.

| Setting | Proposed | From |
| --- | --- | --- |
| `areas.audit.unusedExports.roots` | `["src"]` | where the source files are: src, and each package folder with code of its own |
| `areas.audit.unusedExports.entries` | `["**/main.{ts,tsx,js,jsx}","**/index.html","**/vite.config.{ts,mts,js,mjs}","**/vitest.setup.ts","**/test-setup.ts","**/playwright.config.ts","**/eslint.config.{js,mjs}","src/app/config/default-layout.config.ts"]` | the whole list, which replaces the kit's: its defaults, and the files the configs, index.html files and package scripts name |
| `areas.audit.unusedExports.ignore` | `[]` | the workspace app when it sits under a root, and the fixtures under the roots; none when neither does |
| `areas.audit.featureAudit` | `"workspace/src/feature-audit.json"` | beside the About manifest |
| `areas.audit.todoSources` | `["feature-audit:"]` | added to the list: a todo finding's TODO entry names it |

- **`unusedExports.ignore`** holds `src/app/pokeapi/model/`: PokeAPI's response types, copied whole from pokenode-ts and
  kept as they came. Without it, 16 of the first draft's 17 findings were in that folder.
- **`unusedExports.entries`** leaves out `src/app/config/default-layout.config.ts`, which the proposal takes for a tool's
  config by its name; `src/app/root.tsx` imports it.
- An RTK Query API the store registers counts as used, so its hooks are read by hand.
