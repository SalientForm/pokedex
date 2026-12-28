---
state: implemented
evidence: 'The owner decided L3 (Tailwind) on 2026-12-26 and took the recommendation for the rest on 2026-12-28; the roadmap has POK-M4.2 to POK-M4.4 for them.'
summary: >
  Which of the app's libraries to keep and which to replace, decided with the owner: TanStack Query in place of Redux,
  the view history saved, Tailwind in place of Bootstrap and SCSS, inline icons, page transitions by the View
  Transitions API; search, routing and motion kept. The changes are phases POK-M4.2 to POK-M4.4.
followUps:
  - POK-M4.2 TanStack Query and the saved history (L1, L2)
  - POK-M4.3 Tailwind, and the icon font gone (L3, L4)
  - POK-M4.4 Page transitions (L5, L8)
---

# Library direction

**Milestone:** POK-M4.1

POK-M1 brought every library up to date and POK-M2 reviewed the code. This spec decides which libraries the app keeps
on purpose, before the evolution view (POK-M5) is built on them. It also settles the audit's D5 (page exits) and D7
(the store's shape), which were left for this phase (`docs/specs/2026-12-17-code-audit-design.md`).

## What the app uses today

About 1,300 lines of app code. The production build is one 558 kB script (185 kB gzip) and a 324 kB stylesheet (49 kB
gzip), plus fonts. Vite warns above 500 kB. Measured on 2026-12-26 by building each library alone, minified, in
production mode, with React left out:

| Library | Used for | Minified | gzip |
| --- | --- | --- | --- |
| Redux Toolkit, RTK Query, react-redux | the index, the selected Pokemon and the history (two slices); a Pokemon and its evolution chain (two `createApi`) | 122.1 kB | 35.1 kB |
| React Router 8.5 | three pages, redirects, and `useBlocker` for page exits | 123.3 kB | 34.7 kB |
| motion 15 | the fade of the page and of each result card | 57.9 kB | 16.9 kB |
| fuse.js 7.5 | fuzzy search over 1,351 names | 33.9 kB | 10.4 kB |
| react-bootstrap 2.10 | `Card`, `Button`, `Form` and `Badge` | 18.6 kB | 4.7 kB |
| Bootstrap 5.3 CSS | its reset and about 15 utility classes; the app's look is its own 749 lines of SCSS modules | 232 kB | 31 kB |
| bootstrap-icons | two chevrons, as a 134 kB icon font and its stylesheet | 100 kB CSS | 14 kB, plus the font |
| for comparison: TanStack Query 5.108 | not used | 44.1 kB | 11.0 kB |

## Decisions

Each says what is decided, the options, and a recommendation. **Effort** is the size of the phase it would become.

| | Decision | Decided |
| --- | --- | --- |
| L1 | TanStack Query replaces Redux Toolkit, RTK Query and react-redux | the recommendation, 2026-12-28 |
| L2 | The view history in React state, saved in `localStorage`, the 20 most recent | the recommendation, 2026-12-28 |
| L3 | Tailwind replaces Bootstrap and react-bootstrap; `sass` and every `.scss` file go | the owner's choice, 2026-12-26 |
| L4 | Two inline SVG chevrons; bootstrap-icons goes | the recommendation, 2026-12-28 |
| L5 | Page transitions by the View Transitions API; `useDelayNavigate` goes | the recommendation, 2026-12-28 |
| L6 | The whole index and fuse.js stay | the recommendation, 2026-12-28 |
| L7 | React Router stays | the recommendation, 2026-12-28 |
| L8 | motion stays for the result cards; the page's first fade may move to CSS | the recommendation, 2026-12-28 |

### L1. The data layer: Redux Toolkit and RTK Query, or TanStack Query

Nearly everything the app holds comes from PokeAPI: the index (fetched once, never changed), a Pokemon, and its
evolution chain. What is the app's own is small: the selected Pokemon and the view history. Redux carries that in two
slices, two `createApi` instances on one base URL, a root state typed by hand, and a history "thunk" that does
synchronous work (D7).

- **TanStack Query (recommended).** The index, a Pokemon and a chain become three `useQuery` hooks, each fetched with
  the existing `pokeApiFetch`, which keeps PokeAPI's responses across reloads (POK-M2.2) and stays as it is. The index
  never goes stale, and its Fuse index is memoised from it. The Pokemon shown is the one in the page's URL, as now,
  and "Last viewed" is the newest history entry (L2), so the selected id the index slice keeps today is not needed.
  Redux, react-redux and the store go: 35.1 kB gzip out, 11.0 kB in, and the script falls under Vite's 500 kB
  warning (POK-7). D7 is settled by removal. The evolution view is built on it.
- **Keep Redux and fix D7.** One `createApi`, the history as a plain reducer, the root state inferred, the
  serialisable check back on. Fewer changes now, and the app keeps a store it hardly needs.

**Effort:** moderate. Six components change from `useSelector` to hooks, the two slices and two services become three
small hooks, and their tests are rewritten as behaviour tests with a fresh `QueryClient` each (the audit's D9).

### L2. The view history

Today it lives in Redux, grows without limit and is lost on reload.

- **Kept in React state and saved in the browser, the 20 most recent (recommended).** A small context with
  `localStorage` behind it: a visitor's history survives a reload, and the column never grows past what fits.
- **As today, in memory only,** without a cap or with one.

**Effort:** small, and done with L1, since the history leaves Redux either way.

### L3. Styling: Bootstrap and react-bootstrap

**Decided (owner, 2026-12-26): Tailwind replaces Bootstrap, and SCSS goes.** Every style is written in Tailwind, and
`sass` and every `.scss` file are removed.

The app's look is its own 16 SCSS files (749 lines, mostly CSS modules). Bootstrap supplies its reset, four components
that render plain elements with its classes (a card `div`, a `button`, a `form` with an `input`, a badge `span`), and
about 15 utility classes used once or twice each (spacing such as `p-3` and `mb-2`, flex helpers such as `d-flex` and
`flex-grow-1`, `w-100`, `visually-hidden`). Its 31 kB gzip stylesheet is mostly rules the app never uses.

What the phase does:

- Tailwind 4 through its Vite plugin (`@tailwindcss/vite`), with one CSS entry file in place of `styles.scss`.
  Bootstrap, react-bootstrap and `sass` are uninstalled.
- The four react-bootstrap components become plain elements with Tailwind classes; each SCSS module's rules become
  classes on its component, and its module is deleted.
- The app's colours, the Nunito font and its keyframes (`base-animations.scss` and the ones in the modules) become
  theme values in the entry file's `@theme`, so they are named once (`--color-*`, `--font-*`, `--animate-*`).
- What can't be a class stays plain CSS in the entry file: the page background on `html` and `body`, and the
  `::view-transition-*` rules if L5 takes the View Transitions API.
- The accessibility phase (POK-M2.3) and small screens (POK-M2.4) then work in Tailwind, with its responsive and
  `motion-reduce:` variants.

Options considered:

- **The app's own CSS modules and a short reset** (recommended in the first draft): the smallest change, keeping SCSS.
- **Keep Bootstrap.** Nothing changes; the stylesheet stays.
- **Tailwind** (chosen): rewrites the 749 lines as classes, and the app's styles live in one system with no
  preprocessor.

**Effort:** moderate to large. Sixteen style files and the components that use them, then a visual check of every page
against the current build.

### L4. Icons

Two chevrons on the detail page load bootstrap-icons: a 134 kB font and a 14 kB gzip stylesheet. **Recommended:** two
inline SVGs, with names for screen readers (which POK-M2.3 needs anyway), and bootstrap-icons removed. This holds
with Tailwind too, which has no icons of its own. **Effort:** small; done with L3.

### L5. Page exits (the audit's D5)

A page fades and slides out before the next one shows. `useDelayNavigate` does it by blocking the navigation with
React Router's `useBlocker`, waiting 225 ms, then letting it through: 50 lines with a history of timing bugs (one fixed
in POK-M2.2).

Today the exit is one piece: the page container fades and drops. The entry reads as a series because the new page's
parts (the header, the sprite, the detail, the history) each run their own mount animation, at different lengths.

- **The View Transitions API, through React Router's `viewTransition` option (recommended).** The browser snapshots
  the old page, renders the new one and animates between them with CSS. No blocking, no timer. It is in every current
  browser: Chrome and Edge 111, Safari 18, Firefox 144. In an older one the page changes without animation.
  `useDelayNavigate` and its exit classes go.
  - Out, then in after a delay, is two rules on one named container: the old one fades and drops, and the new one
    starts after the old one ends.
  - The new page is live during the transition, so its parts' mount animations still play in sequence.
  - The old page is a frozen picture, so its parts can't run exit animations of their own. Each part that should leave
    on its own needs its own `view-transition-name` and a rule with its delay: fine for a few named parts, awkward for
    a list of cards.
  - The root is captured by default, background included. The root's capture is turned off and only the content
    container is named, so the background stays put.
  - It is best at morphing one element into another, such as a result card's sprite into the detail page's sprite.
- **motion's `AnimatePresence`.** The outgoing page stays live while it leaves, so a staggered exit of its parts is
  written in the components and works in every browser. It needs the outgoing page kept rendered (a frozen outlet),
  a little more code than the CSS route.
- **Keep `useDelayNavigate`.**

**Effort:** small.

**Built (POK-M4.4, 2026-12-28).** A prototype compared today's exits, the whole page by View Transitions, and its
parts in series. The owner chose the series: each named part of the old page leaves in turn, then each part of the new
one arrives in turn (`src/styles/page-transitions.scss`, through `usePageNavigate`). It shipped before POK-M4.3, so its
rules are SCSS until then.

### L6. Search: the whole index and fuse.js

PokeAPI has no search, so the app fetches all 1,351 names once and searches them locally. **Recommended: keep both.**
The index is one request, kept across reloads; fuse.js is 10.4 kB gzip and does the fuzzy matching well (POK-1's
search by number adds to it, not replaces it). **Effort:** none.

### L7. Routing: React Router

**Recommended: keep React Router**, as a data router in library mode. Three pages need nothing more. TanStack Router
would let Workspace Wayfinder read the routes without a reader of the repository's own, but the kit now reads React
Router's route objects (its pull request 13, POK-8), so that is no reason to move. **Effort:** none.

### L8. motion

It fades the page in once and each result card in once; a CSS animation restarted when React moved a card as results
reordered (POK-M2.2). **Recommended: keep it** for the cards. If L5's transitions also cover the first page's fade,
the page's fade moves to CSS, and motion is used only by the cards. **Effort:** none, or part of L5's phase.

## Phases

| Phase | Covers | Depends on |
| --- | --- | --- |
| POK-M4.2 The data layer on TanStack Query, the history saved | L1, L2 | POK-M4.1 |
| POK-M4.3 Tailwind in place of Bootstrap and SCSS; the icon font gone | L3, L4 | POK-M4.1 |
| POK-M4.4 Page transitions by the View Transitions API | L5, L8 | POK-M4.3 (the transitions are written in its CSS) |

POK-M5.1 (the evolution view's spec) can be written alongside them; POK-M5.2 builds on POK-M4.2 and POK-M4.3.
POK-M2.3 and POK-M2.4 then depend on POK-M4.3 instead of on this phase's decision. The sequence becomes POK-M4.2,
POK-M4.3, POK-M4.4, POK-M5.1, POK-M5.2, POK-M2.3, POK-M2.4, POK-M6.1.

## Not decided here

The evolution view's own design (POK-M5.1); the fonts, which POK-M2.2 settled; the test tools, which POK-M1.1 settled.
