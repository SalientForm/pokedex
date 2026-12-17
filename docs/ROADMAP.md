# Roadmap

Reviewed: 2026-12-17

What gets built next, and in what order. A **milestone** (`POK-M<n>`) is one outcome; a **phase** (`POK-M<n>.<k>`) is
an independently shippable step towards it. The order under **Sequence** is a forecast, not a commitment. Each phase
ends with UAT by the owner before the next one starts. Shipped phases collapse to a row under **Completed**. Work that
aligns with no milestone gets a `POK-X<n>` id under **Outside the roadmap**. The format is Workspace Wayfinder's (its
`docs/formats.md`), written ahead of the install in POK-M3.1 so the install adopts it rather than rewriting it. The
prefix `POK` follows the kit's rule for a one-word name (its first three letters).

## Sequence

1. POK-M1.1
2. POK-M1.2
3. POK-M2.1
4. POK-M2.2
5. POK-M3.1
6. POK-M4.1
7. POK-M5.1
8. POK-M5.2
9. POK-M6.1

## POK-M1. Up to date and on the hub

The app runs on the current release of every library it uses, on the default stack (Node 24, pnpm, Vite), with no
regressions, and it is served by the Zirlyn workspace hub from its own port block.

### POK-M1.1 Current libraries and toolchain

- **Status:** in progress
- **Kind:** migration
- **Goal:** Every dependency is on its current major. Nx and Cypress are gone, replaced by plain pnpm scripts and
  Playwright smoke tests. Typecheck, lint, unit tests, build and smoke tests pass, and the owner's UAT finds no
  regression.
- **Not in scope:** Swapping one library for another (RTK Query, react-bootstrap and others are POK-M4.1). Fixing
  defects the upgrade does not cause or expose (POK-M2).
- **Depends on:** —
- **Spec:** docs/specs/2026-12-17-current-libraries-design.md
- **Plan:** docs/plans/2026-12-17-current-libraries-plan.md

### POK-M1.2 Registered with the workspace hub

- **Status:** in progress
- **Kind:** infrastructure
- **Goal:** Pokedex has its own port block in the Zirlyn block ledger and a `workspace-hub.json` manifest. Its dev
  server runs under the hub on that block, reached through Tailscale Serve on the same port.
- **Not in scope:** A deployed build (POK-M6.1). The workspace's own port is set in the manifest in POK-M3.1.
- **Depends on:** POK-M1.1
- **Spec:** docs/specs/2026-12-17-current-libraries-design.md
- **Plan:** docs/plans/2026-12-17-current-libraries-plan.md

## POK-M2. Audited

The whole app has been reviewed. Low-risk fixes are in, and every other finding has been decided with the owner:
fixed, scheduled on this roadmap, or recorded in the TODO list.

### POK-M2.1 Code review and low-risk fixes

- **Status:** not started
- **Kind:** infrastructure
- **Goal:** A code review of the entire app (correctness, React and Redux usage, accessibility, tests, dead code). The
  low-risk, easy fixes go straight in. Everything else is written up as findings.
- **Not in scope:** Library swaps (POK-M4.1). The evolution view (POK-M5).
- **Depends on:** POK-M1.1
- **Spec:** —
- **Plan:** —

### POK-M2.2 Findings decided with the owner

- **Status:** not started
- **Kind:** infrastructure
- **Goal:** Each remaining finding is reviewed with the owner and becomes a fix, a roadmap phase or a TODO entry.
- **Depends on:** POK-M2.1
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
  in POK-M2 points to.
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
  and `pokemon-thumb.tsx`.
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
  in the spec.
- **Depends on:** POK-M5.2
- **Spec:** —
- **Plan:** —

## Completed

| ID | Title | Shipped | Spec / plan |
| --- | --- | --- | --- |

## Outside the roadmap

Next X: 1

| ID | Title | Spec | Plan |
| --- | --- | --- | --- |
