# Roadmap

Reviewed: 2026-12-17

What gets built next, and in what order. A **milestone** (`POK-M<n>`) is one outcome; a **phase** (`POK-M<n>.<k>`) is
an independently shippable step towards it. The order under **Sequence** is a forecast, not a commitment. Each phase
ends with UAT by the owner before the next one starts. Shipped phases collapse to a row under **Completed**. Work that
aligns with no milestone gets a `POK-X<n>` id under **Outside the roadmap**. The format is Workspace Wayfinder's (its
`docs/formats.md`), written ahead of the install in POK-M3.1 so the install adopts it rather than rewriting it. The
prefix `POK` follows the kit's rule for a one-word name (its first three letters).

## Sequence

1. POK-M2.1
2. POK-M2.2
3. POK-M3.1
4. POK-M4.1
5. POK-M5.1
6. POK-M5.2
7. POK-M2.3
8. POK-M2.4
9. POK-M6.1

## POK-M2. Audited

The whole app has been reviewed. Low-risk fixes are in, and every other finding has been decided with the owner:
fixed, scheduled on this roadmap, or recorded in the TODO list.

### POK-M2.1 Code review and low-risk fixes

- **Status:** specified
- **Kind:** infrastructure
- **Goal:** A code review of the entire app (correctness, React and Redux usage, accessibility, tests, dead code). The
  low-risk, easy fixes go straight in. Everything else is written up as findings.
- **Not in scope:** Library swaps (POK-M4.1). The evolution view (POK-M5).
- **Depends on:** POK-M1.1
- **Spec:** docs/specs/2026-12-17-code-audit-design.md
- **Plan:** —

### POK-M2.2 Findings decided with the owner

- **Status:** specified
- **Kind:** infrastructure
- **Goal:** Each remaining finding is reviewed with the owner and becomes a fix, a roadmap phase or a TODO entry.
- **Depends on:** POK-M2.1
- **Spec:** docs/specs/2026-12-17-code-audit-design.md
- **Plan:** —

### POK-M2.3 Accessible by keyboard and screen reader

- **Status:** not started
- **Kind:** feature
- **Goal:** Every action is a link or a button with a name: previous and next, the history items and the result
  cards. The header's Search and Browse become links. The search box has a label. The pages have landmarks and a
  heading. `eslint-plugin-jsx-a11y` comes back once it supports ESLint 10, or an equivalent check runs in the tests
  (audit D8).
- **Depends on:** POK-M4.1 (its styling decision), POK-M5.2 (so the evolution view is included)
- **Spec:** —
- **Plan:** —

### POK-M2.4 Small screens

- **Status:** not started
- **Kind:** feature
- **Goal:** The app works on a phone. The fixed `min-width: 58rem` and the three columns give way to a layout that
  stacks, with no sideways scrolling (audit D10).
- **Depends on:** POK-M4.1 (its styling decision), POK-M5.2 (so the evolution view is included)
- **Spec:** —
- **Plan:** —

## POK-M3. Workspace Wayfinder

The repository runs its own Workspace Wayfinder instance and follows the structure the kit enforces: its document
set, its spec ledger and reviews, and its skills.

### POK-M3.1 Workspace Wayfinder installed and onboarded

- **Status:** not started
- **Kind:** infrastructure
- **Goal:** Install the current Workspace Wayfinder release (0.6.0 on 2026-12-17) with `wayfinder init`, run the
  `wayfinder-onboard` skill and each area's skill, and give the workspace one port in the block. Report every conflict
  between what the kit expects and a repository shaped like Pokedex (it may have none).
- **Depends on:** POK-M2.2
- **Spec:** —
- **Plan:** —

## POK-M4. Library direction

Which libraries the app keeps is decided on purpose rather than inherited from 2023.

### POK-M4.1 Library migrations decided

- **Status:** not started
- **Kind:** migration
- **Goal:** Decide with the owner which swaps to make, and add a phase for each one chosen. Candidates: Redux Toolkit
  and RTK Query to TanStack Query (with the view history in React state or a small store); react-bootstrap and
  Bootstrap to another styling approach; the index fetch and fuzzy search (`fuse.js`); and any other swap the audit
  in POK-M2 points to. From the audit (`docs/specs/2026-12-17-code-audit-design.md`), also settle these. D5: page
  exits by `useDelayNavigate`, the View Transitions API or motion's `AnimatePresence`. D6: REST or GraphQL, sprites
  from the id, and a cache that survives a reload. D7: the store's shape, one API, the history (capped and persisted
  or not).
- **Depends on:** POK-M2.2, POK-M3.1
- **Spec:** —
- **Plan:** —

## POK-M5. Evolution view

A Pokemon's detail page shows its whole evolution family, including branches (Eevee's eight evolutions, Tyrogue's
three, Wurmple's split). Each stage says how it is reached and links to that Pokemon.

### POK-M5.1 Evolution view specified

- **Status:** not started
- **Kind:** feature
- **Goal:** A spec and plan for the branching evolution view, on the libraries POK-M4.1 decides. Prior art: the
  unmerged `evolution-chain` branch (8 commits, 2023-10 to 2024-01), which has a start on `evolution-chain-view.tsx`
  and `pokemon-thumb.tsx`. The 2023 notes also asked to separate the evolution chain's provider from the Pokemon
  provider.
- **Depends on:** POK-M4.1
- **Spec:** —
- **Plan:** —

### POK-M5.2 Evolution view built

- **Status:** not started
- **Kind:** feature
- **Goal:** Build the view from the POK-M5.1 spec, then UAT.
- **Depends on:** POK-M5.1
- **Spec:** —
- **Plan:** —

## POK-M6. Live

Pokedex is deployed for anyone to use, the same way Elegant Passwords is.

### POK-M6.1 Deployed to GitHub Pages

- **Status:** not started
- **Kind:** infrastructure
- **Goal:** GitHub Actions run the checks on every push and pull request. Every push to `main` builds the app under
  its Pages base path and publishes it to GitHub Pages, following Elegant Passwords' `check.yml`, `ci.yml` and
  `pages.yml`. Client-side routes survive a reload on Pages, through a `404.html` fallback or a hash router, decided
  in the spec. A footer says the data comes from PokeAPI and that the app is not affiliated with Nintendo, Game Freak or
  The Pokémon Company (audit D3).
- **Depends on:** POK-M5.2, POK-M2.3, POK-M2.4
- **Spec:** —
- **Plan:** —

## Completed

| ID | Title | Shipped | Spec / plan |
| --- | --- | --- | --- |
| POK-M1.1 | Current libraries and toolchain: pnpm, Node 24, React 19, Redux Toolkit 2, React Router 8, Vite 8, TypeScript 7; Nx and Cypress replaced by plain scripts and Playwright | 2026-12-17 | docs/specs/2026-12-17-current-libraries-design.md |
| POK-M1.2 | Registered with the workspace hub on block 4310-4319, served on 4310 through Tailscale Serve | 2026-12-17 | docs/plans/2026-12-17-current-libraries-plan.md |

## Outside the roadmap

Next X: 1

| ID | Title | Spec | Plan |
| --- | --- | --- | --- |
