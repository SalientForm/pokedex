# TODO

Reviewed: 2026-12-17
Next ID: 8

Ideas, tasks and small items that are not yet planned. Each entry keeps its id (`POK-<n>`) for life; ids are never
reused. Planning or finishing an entry deletes it from this file. Order is priority, highest first. The first entries
came from `notes.log` and the 2023 README's "Next steps" (POK-M2.1); the format is Workspace Wayfinder's.

## POK-1 Search by Pokedex number

- **Area:** app
- **Source:** user
- **Added:** 2026-12-17

Typing `25` or `#025` finds Pikachu. The search is fuzzy over names only today.

## POK-2 Names of the previous and next Pokemon on the detail page

- **Area:** app
- **Source:** user
- **Added:** 2026-12-17

Show which Pokemon the previous and next buttons lead to, in the detail title or on the buttons themselves.

## POK-3 More details in a column on the detail page

- **Area:** app
- **Source:** user
- **Added:** 2026-12-17

Types, height, weight, stats and the flavour text beside the image, the way pokemon.com's Pokedex pages lay them out
(the reference in `notes.log` was its Feraligatr page).

## POK-4 Preload a Pokemon when its search result is hovered

- **Area:** app
- **Source:** user
- **Added:** 2026-12-17

Prefetch the Pokemon's details, image and evolution chain on hover, so opening it is instant.

## POK-5 A favicon of our own

- **Area:** app
- **Source:** user
- **Added:** 2026-12-17

`public/favicon.ico` is still the scaffold's.

## POK-6 More sources of Pokemon data

- **Area:** app
- **Source:** user
- **Added:** 2026-12-17

Bring in data PokeAPI does not hold, such as alternate forms explained, lore and where to find each Pokemon, perhaps
through retrieval over other sources (a RAG solution). Raised with audit D11, when previous and next stopped stepping
into alternate forms.

## POK-7 Revisit the bundle size

- **Area:** app
- **Source:** docs/specs/2026-12-17-code-audit-design.md
- **Added:** 2026-12-17

The build is 562 kB (185 kB gzip), over Vite's 500 kB warning, with nothing split (audit D12). Revisit after
POK-M4.1, which may change the largest dependencies.

