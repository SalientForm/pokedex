---
state: implemented
evidence: 'Merged to main as 88d690e (2026-12-19): pnpm check passes (34 unit tests, 30 smoke tests); owner''s UAT passed on 2026-12-19.'
summary: >
  The POK-M2.1 code review of the whole app (src/, the configs, styles and assets), after the POK-M1 upgrade. Two
  reads, mine and an independent reviewer's, each finding checked against the code. Low-risk fixes went straight in on
  chore/pok-m2-audit; the owner decided each of the others in POK-M2.2, where they became a fix, a roadmap phase or a
  TODO entry.
followUps:
  - Library and architecture questions, decided in POK-M4.1 (D7 in POK-M4.2, D5's animations in POK-M4.4)
  - Accessibility (D8) — POK-M2.3
  - Small screens (D10) — POK-M2.4
  - The fan-site footer (D3) — POK-M6.1
  - More data sources (D11) and the bundle size (D12) — POK-6, POK-7
---

# Code audit

**Milestone:** POK-M2.1

Scope: every file under `src/` except the PokeAPI type declarations (`src/app/pokeapi/model/`), plus `index.html`,
the styles, the assets and the configs. About 1,600 lines of app code. Evidence: `pnpm check` (typecheck, lint,
Prettier, 22 unit tests, build, 18 smoke tests on the build and the dev server).

## Fixed in POK-M2.1

| # | Finding | Fix |
| --- | --- | --- |
| F1 | If PokeAPI failed or was slow, the app showed a blank page forever. The index fetch never checked `response.ok`, and nothing read the error state. | A loading message, then an error with **Try again**; a failed response is an error |
| F2 | The detail page waited for an evolution chain it never displayed (two extra requests per Pokemon). If either failed, a loaded Pokemon showed "(No pokemon selected.)", which was also shown during every load. | The page waits only for the Pokemon and says *Loading…* or *could not be loaded*. The chain query stays for POK-M5, with its errors handled and its `console.log`s gone |
| F3 | `/pokemon/detail/abc` stored `NaN` as the selected Pokemon and added a history entry " #0NaN". | An id not in the index opens the last viewed Pokemon (#1 before any) |
| F4 | The first visit showed "Last viewed: Bulbasaur" beside "(No history available.)". | Nothing is selected until a Pokemon is viewed |
| F5 | Routing: `/pokemon` was a blank page. Unknown paths pushed a redirect, so Back looped. The error page sat on a route that could never match. | An index redirect, `replace` redirects, and the error page on the root route |
| F6 | Search trimmed the box on every keystroke, so spaces could not be typed. The debounce timer lived in state, and cleanup cleared the wrong timer. | Trim only what is searched; a local timer cleared by its own effect |
| F7 | A new Fuse index over ~1,300 names was built on every render and every store change. | One memoised Fuse index per index; the search is memoised per text |
| F8 | A sprite that failed to load hung its image forever (no `onerror`, cached for the session). | A failed image resolves as failed and is retried next time |
| F9 | History items requested `url("undefined")` while loading, and leaked a timer. | Guarded, and the timer is cleared |
| F10 | Dead code: unused endpoints (one typed wrongly), a no-op entity adapter, `AnimatePresence` around a router that never unmounts, a literal `key={'location.pathname'}`, unused imports and variables. 36 lint warnings, now 13. | Removed. The 13 left are all `PreloadedImage` (D4) |
| F11 | Tests replaced the shared store's `dispatch` without restoring it, and mocked a file that does not exist. | Spies restored, and the mock names the real file. New tests cover F1, F3, F4 and F6 |
| F12 | The PokeAPI types were copied from pokenode-ts (MIT) without its licence. | Its licence is kept beside them |
| F13 | Unused: the `.eot` fonts, `icons.*`, and the two seed files (388 KB). `notes.log` was tracked but ignored by a pattern that never matched. | Removed; the notes became `docs/TODO.md` (POK-1 to POK-5) |
| F14 | Found in UAT: result cards faded in, vanished and faded in again. As typing reordered the results, React moved the cards, and the browser restarts a CSS animation on a moved element. Also, the page first searched for nothing, and for the saved text 250 ms later. | Cards fade in with motion, which a move does not restart, and the saved search is the first one shown. Smoke tests watch every frame for both |

## For decision (POK-M2.2)

Each finding has a recommendation. The owner's decision is recorded here and becomes a fix, a phase or a TODO entry.

### Licensing and going live

- **D1. The Flexo fonts.** `src/assets/fonts/285B7A_*.woff` is a MyFonts webfont kit of Flexo, a commercial typeface.
  It is committed to a public repository and would be served publicly by POK-M6. *Recommendation:* replace it with an
  openly licensed rounded sans (for example Nunito or Varela Round, self-hosted) and delete the files. The files stay
  in git history unless it is rewritten, and rewriting is not recommended.
- **D2. The background image is hotlinked from Pinterest** (`i.pinimg.com`, Poké Ball art) in `src/styles.scss`. It
  is someone else's image, on someone else's server. *Recommendation:* draw the ball in CSS or SVG, or drop it.
- **D3. A fan-site notice for POK-M6.** The app shows Pokémon names and PokeAPI's sprites. *Recommendation:* a small
  footer before going live: data from PokeAPI, and not affiliated with Nintendo, Game Freak or The Pokémon Company.

### Bugs whose fix is a design choice

- **D4. `PreloadedImage` keeps its images in refs and reads them during render.** These are the 13 remaining lint
  warnings. It updates only because other renders happen to come along. *Recommendation:* rewrite it with state (a
  moderate change) in POK-M2.2, or as part of the detail page's work in POK-M5.
- **D5. The delayed exit animation (`useDelayNavigate`) can leave the page invisible.** Click a result, then the
  header's Search within 225 ms. The blocker resets, the cleanup clears the timer but not its ref, and the page stays
  at `opacity: 0` until the next navigation. *Recommendation:* a small fix now (reset the ref and the status in
  cleanup, with a test). Decide in POK-M4.1 whether exits move to the View Transitions API or motion's
  `AnimatePresence`.

### Architecture, for POK-M4.1

- **D6. N+1 requests.** Every search requests up to 25 full `/pokemon/{id}` records, which are large, mostly the moves
  list, only to show a sprite, name and abilities. Cards stay empty until each arrives, and a failed one vanishes.
  *Options:* sprite URLs built from the id (with abilities only on the detail page), PokeAPI's GraphQL endpoint, or
  keep it and add skeletons.
- **D7. The Redux structure.**
  - Two `createApi` instances share one base URL.
  - The history "thunk" does synchronous work.
  - The root state's query slices are typed as `Reducer`.
  - `serializableCheck: false` hides mistakes.
  - The history grows without limit and is lost on reload.

  *Recommendation:* settle these with the TanStack Query decision rather than polish them now. Persisting a capped
  history is a feature decision either way.

### Quality phases

- **D8. Accessibility.** Previous and next, the history items and the result cards are clickable `div`s, with no
  keyboard access, role or label; the chevrons have no name. The header uses buttons with `navigate`, not links (no
  `href`, no open in a new tab). The search box has only a placeholder, and there are no landmarks or heading.
  `eslint-plugin-jsx-a11y` was dropped in POK-M1.1 (it has no ESLint 10 release). *Recommendation:* a phase,
  POK-M2.3, before POK-M6.
- **D9. Tests.** About 12 of the 22 unit tests only assert that something rendered, and all share one store.
  *Recommendation:* a `makeStore()` factory and behaviour tests, folded into whichever phase next touches each
  component. A phase of its own would test code that POK-M4 may replace.
- **D10. No small screens.** `body { min-width: 58rem }`, and a three-column layout. *Recommendation:* a phase
  before POK-M6, since a public app will be opened on phones.

### Small

- **D11. Alternate forms in the index.** The index holds forms with ids from 10001 (Deoxys-Attack, Mega
  Venusaur…). Search finds them, and *next* after #1025 goes to #10001. *Recommendation:* keep them in search, and
  have previous and next step through species only. TODO.
- **D12. Bundle size.** 562 kB (185 kB gzip), over Vite's 500 kB warning, and nothing is split. *Recommendation:*
  TODO; revisit after POK-M4, which may change the largest dependencies.

## Decisions

Decided by the owner on 2026-12-17 (POK-M2.2), D6 on 2026-12-18. "Recommendation" means the recommendation above was taken.

| # | Decision | Where it went |
| --- | --- | --- |
| D1 | Recommendation | Done: Nunito (OFL, `@fontsource-variable/nunito`, self-hosted) replaced Flexo; the font files are deleted; history is not rewritten |
| D2 | Draw the ball | Done: `src/assets/poke-ball.svg`, a hand-drawn SVG of about 2 KB that Vite inlines, at the old image's size and place |
| D3 | Recommendation | POK-M6.1's goal: the footer before going live |
| D4 | Recommendation | Done: `PreloadedImage` keeps its images in state, with tests; no lint warnings remain |
| D5 | Recommendation | Done: an exit cut short by another navigation is abandoned and the page shows again, with a smoke test that failed before the fix. The animation approach is part of POK-M4.1; POK-M4.4 replaced the hook with view transitions on 2026-12-28 |
| D6 | Options A and C; GraphQL not pursued (2026-12-18) | Done (below) |
| D7 | Recommendation | POK-M4.1's goal |
| D8 | Recommendation | POK-M2.3 |
| D9 | Recommendation | Each component's tests improve when the component is next changed |
| D10 | Recommendation | POK-M2.4 |
| D11 | Recommendation, and a TODO for more data sources | Done: previous and next step through species, and leave a form for the species around it (unit tests). TODO POK-6 |
| D12 | A TODO to revisit | TODO POK-7 |

### D6, GraphQL: what was found

- PokeAPI's GraphQL API is Hasura-based and still labelled **beta**: `https://beta.pokeapi.co/graphql/v1beta`, with a
  `v1beta2` schema in the repository. The docs page `pokeapi.co/docs/graphql` is gone (404), and no rate limit is
  published.
- On 2026-12-17 both GraphQL endpoints answered **522** (Cloudflare could not reach the origin) on each of two
  rounds of tries. REST answered in 0.1 s.
- **Caching before this decision.** The index of names is kept in Redux for the session. A fetched Pokemon is kept by RTK Query, but
  only while something shows it, plus 60 seconds (`keepUnusedDataFor`). Nothing the
  app keeps survives a reload, though PokeAPI's headers let the browser's own HTTP cache reuse a response for 24 hours.

| Option | What changes | Effort |
| --- | --- | --- |
| A. Sprites from the id | Result cards build the sprite URL from the id (PokeAPI's sprites repository) and show the name from the index. Abilities move to the detail page only. No request per card. | About 2 hours, with tests |
| B. GraphQL | One query per search for the 25 results (name, sprites, abilities), and later one for a whole evolution family. It needs a REST fallback while the endpoint is beta and unreliable, typed queries, and mocks for both. | 1 to 2 days, then upkeep of two data paths |
| C. Keep REST, persist the cache | Keep the 25 requests, add skeleton cards, and persist fetched Pokemon across reloads (IndexedDB, or TanStack Query's persister if POK-M4.1 chooses it). | Half a day |

**Decided by the owner on 2026-12-18: A and C, no GraphQL.** Done in POK-M2.2:

- **A.** Result cards, the *Last viewed* card and the history show the sprite at the address built from the id, with the
  name and number from the index. A search makes no PokeAPI request. Abilities show on the detail page only. On
  2026-12-18 that address held a sprite for 1,343 of the index's 1,351 Pokemon; PokeAPI has none for the other eight
  (the Koraidon and Miraidon modes), whose cards show "?".
- **C, the cache.** `src/app/pokeapi/pokeapi-fetch.ts` wraps `fetch` for every PokeAPI request, the index included, and
  keeps responses in the browser's Cache Storage. A kept response is used for a week, then fetched again; if PokeAPI is
  unreachable or failing, it is used however old it is. The newest 200 responses are kept, and always the index. It sits
  below RTK Query, so it carries over whichever data library POK-M4.1 chooses.
- **C, placeholders.** With A, the cards have nothing to wait for but the sprite, which has a placeholder. The detail
  page shows the name, previous and next at once, with placeholders for the image and abilities. If a Pokemon fails to
  load, the page names it and says so; before, it kept showing the previous Pokemon under the new address.
