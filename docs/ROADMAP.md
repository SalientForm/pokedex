# Roadmap

Reviewed: 2026-12-28

What gets built next, and in what order. A **milestone** (`POK-M<n>`) is one outcome; a **phase** (`POK-M<n>.<k>`) is
an independently shippable step towards it. The order under **Sequence** is a forecast, not a commitment. Each phase
ends with UAT by the owner before the next one starts. Shipped phases collapse to a row under **Completed**. Work that
aligns with no milestone gets a `POK-X<n>` id under **Outside the roadmap**. The format is Workspace Wayfinder's (its
`docs/formats.md`), checked by `pnpm workspace:check`. The prefix `POK` follows the kit's rule for a one-word name (its
first three letters).

## Sequence

1. POK-M4.2
2. POK-M4.3
3. POK-M4.4
4. POK-M5.1
5. POK-M5.2
6. POK-M2.3
7. POK-M2.4
8. POK-M6.1

## POK-M2. Audited

The whole app has been reviewed. Low-risk fixes are in, and every other finding has been decided with the owner:
fixed, scheduled on this roadmap, or recorded in the TODO list.

### POK-M2.3 Accessible by keyboard and screen reader

- **Status:** not started
- **Kind:** feature
- **Goal:** Every action is a link or a button with a name: previous and next, the history items and the result
  cards. The header's Search and Browse become links. The search box has a label. The pages have landmarks and a
  heading. `eslint-plugin-jsx-a11y` comes back once it supports ESLint 10, or an equivalent check runs in the tests
  (audit D8).
- **Depends on:** POK-M4.3 (they are written in Tailwind), POK-M5.2 (so the evolution view is included)
- **Spec:** —
- **Plan:** —

### POK-M2.4 Small screens

- **Status:** not started
- **Kind:** feature
- **Goal:** The app works on a phone. The fixed `min-width: 58rem` and the three columns give way to a layout that
  stacks, with no sideways scrolling (audit D10).
- **Depends on:** POK-M4.3 (they are written in Tailwind), POK-M5.2 (so the evolution view is included)
- **Spec:** —
- **Plan:** —

## POK-M4. Library direction

Which libraries the app keeps is decided on purpose rather than inherited from 2023.

### POK-M4.2 The data layer on TanStack Query, the history saved

- **Status:** not started
- **Kind:** migration
- **Goal:** TanStack Query replaces Redux Toolkit, RTK Query and react-redux. The index, a Pokemon and its evolution
  chain become three query hooks over the existing `pokeApiFetch`, which keeps PokeAPI's responses across reloads. The
  Pokemon shown is the one in the page's URL, and "Last viewed" is the newest history entry. The view history moves to
  React state saved in `localStorage`, the 20 most recent. The store, both slices and both APIs are deleted, settling
  the audit's D7, and their tests become behaviour tests (D9). Decisions L1 and L2 of
  `docs/specs/2026-12-26-library-direction-design.md`.
- **Depends on:** —
- **Spec:** —
- **Plan:** —

### POK-M4.3 Tailwind in place of Bootstrap and SCSS

- **Status:** not started
- **Kind:** migration
- **Goal:** Tailwind 4 replaces Bootstrap and react-bootstrap, and `sass` and every `.scss` file go. The four
  react-bootstrap components become plain elements, each module's rules become classes on its component, and the
  colours, font and keyframes become theme values. The bootstrap-icons font gives way to two inline SVG chevrons with
  names. Every page looks as it does now, checked against the current build. Decisions L3 and L4 of
  `docs/specs/2026-12-26-library-direction-design.md`.
- **Depends on:** —
- **Spec:** —
- **Plan:** —

### POK-M4.4 Page transitions by the View Transitions API

- **Status:** not started
- **Kind:** migration
- **Goal:** Pages change through React Router's `viewTransition`: the old page leaves, then the new one arrives, with
  only the content above the background moving. `useDelayNavigate` and its exit classes go, settling the audit's D5;
  motion stays for the result cards, and the page's first fade may move to CSS. Decisions L5 and L8 of
  `docs/specs/2026-12-26-library-direction-design.md`. The owner approved a prototype on 2026-12-28 (`src/app/proto/`,
  a corner panel that switches between today's exits, the whole page by View Transitions, and its parts in series);
  this phase builds the chosen take in Tailwind and deletes the prototype and its panel.
- **Depends on:** POK-M4.3
- **Spec:** —
- **Plan:** —

## POK-M5. Evolution view

A Pokemon's detail page shows its whole evolution family, including branches (Eevee's eight evolutions, Tyrogue's
three, Wurmple's split). Each stage says how it is reached and links to that Pokemon.

### POK-M5.1 Evolution view specified

- **Status:** not started
- **Kind:** feature
- **Goal:** A spec and plan for the branching evolution view, on the libraries POK-M4.1 decided. Prior art: the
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
- **Depends on:** POK-M5.1, POK-M4.2, POK-M4.3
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
- **Depends on:** POK-M5.2, POK-M2.3, POK-M2.4, POK-M4.4
- **Spec:** —
- **Plan:** —

## Completed

| ID | Title | Shipped | Spec / plan |
| --- | --- | --- | --- |
| POK-M1.1 | Current libraries and toolchain: pnpm, Node 24, React 19, Redux Toolkit 2, React Router 8, Vite 8, TypeScript 7; Nx and Cypress replaced by plain scripts and Playwright | 2026-12-17 | docs/specs/2026-12-17-current-libraries-design.md |
| POK-M1.2 | Registered with the workspace hub on block 4310-4319, served on 4310 through Tailscale Serve | 2026-12-17 | docs/plans/2026-12-17-current-libraries-plan.md |
| POK-M2.1 | The whole app reviewed, and its low-risk defects fixed | 2026-12-19 | docs/specs/2026-12-17-code-audit-design.md |
| POK-M2.2 | Every audit finding decided with the owner: Nunito and a drawn Poké Ball, the image preloader and exits fixed, search without a request per card, PokeAPI responses kept across reloads | 2026-12-19 | docs/specs/2026-12-17-code-audit-design.md |
| POK-M3.1 | Workspace Wayfinder installed with all six areas on port 4314 (0.6.0, then 0.7.0), and its conflicts with a repository shaped like Pokedex reported to the kit | 2026-12-26 | docs/specs/2026-12-19-workspace-wayfinder-install-design.md |
| POK-M4.1 | Library direction decided: TanStack Query, a saved history, Tailwind without SCSS, inline icons and View Transitions; search, routing and motion kept | 2026-12-28 | docs/specs/2026-12-26-library-direction-design.md |

## Outside the roadmap

Next X: 1

| ID | Title | Spec | Plan |
| --- | --- | --- | --- |
