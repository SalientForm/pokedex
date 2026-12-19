---
state: under-review
summary: >
  Workspace Wayfinder 0.6.0 installed in Pokedex with all six areas, on port 4314: what was chosen, and every conflict
  found between what the kit expects and a repository shaped like this one, with how each was settled here and what, if
  anything, the kit could change.
followUps:
  - Whether a public repository should commit the proprietary kit (C1), for the owner
  - The kit's own fixes (C2, C4, C5, C6, C7), for its TODO list if the owner wants them there
---

# Workspace Wayfinder installed

**Milestone:** POK-M3.1

## What was installed

The kit's `wayfinder init`, then its onboarding skill and each area's skill on its first run. The workspace is an install
of its own in `workspace/`; the app's dependencies and lockfile gained nothing from it.

| Area | Holds |
| --- | --- |
| Readme | the root README |
| Audit | the roadmap, the TODO list, the architecture document, the specs and plans, a review of every document, and a feature audit of three findings |
| Features | four features (three live, the evolution view planned), three routes, and all 17 test files mapped to them |
| API | a placeholder: the app has no API of its own |
| Platform Docs | two pages, Search and Browse, drafted and waiting for the owner to read them |
| About | built from the rest |

New in the repository: six documents (`ABOUT`, `SKILLS`, `ARCHITECTURE`, `FEATURES`, `SETUP`, `ISSUES`), nine skills, a
`@feature:` tag on each smoke test, and `pnpm workspace:check` at the end of `pnpm check`.

## Conflicts

### For the owner

- **C1. The kit is proprietary, and this repository is public and MIT.** An install commits the kit's tarball, its skills
  and its rendered app, so pushing publishes them to anyone. Its licence forbids others to use them, but not to read
  them. Elegant Passwords, also public, already does this. *Settled here:* the README and `ABOUT.md` say the MIT licence
  does not cover them. *Instead:* keep the instance in the kit's own checkout (a hosted workspace), which leaves nothing
  of the kit here; or make the repository private, though GitHub Pages (POK-M6.1) then needs a paid plan.

### In the kit

- **C2. Version 0.6.0 has no GitHub release.** The README installs from one, and the newest is 0.5.0, whose tag is also the
  newest on GitHub. *Settled here:* the tarball in the kit's `pack/` folder, byte for byte the one Elegant Passwords and
  Deep-SKAI commit.
- **C3. An area that does not apply is still shown.** Pokedex will never have an API, yet the API area is in the header
  as a placeholder. Already in the kit's TODO list, as WW-24.
- **C4. Only TanStack Router's routes can be read.** *Settled here:* a 35-line reader of React Router's route objects in
  `workspace/src/workspace.hooks.mjs`, with tests. React Router is common enough for the kit to have one.
- **C5. The kit's skills fail the repository's Prettier check.** The onboarding proposes ignoring the workspace folder, not
  the skills directory, where 10 files are not in this repository's style. *Settled here:* `.prettierignore` and ESLint's
  `ignores` name both.
- **C6. Nothing checks that `.env` is ignored.** The kit asks for `WAYFINDER_GH_USER` in `.env` and says to keep it out of
  git, but does not look; this repository did not ignore it. *Settled here:* it does now.
- **C7. The feature audit's first draft was mostly copied types, and its later runs disown findings made by hand.** 16 of 17
  drafted findings were PokeAPI's response types, which are kept whole on purpose. A `dead-code` finding added by
  reading, as the skill asks, is listed as `gone:` on every later run, because the sweep never reported it. *Settled here:* the types
  are ignored; the two findings made by hand stay.

### In this repository

- **C8. The hub's manifest is not in git.** The kit records its port in the repository's port manifest, but
  `workspace-hub.json` is ignored on this machine, and the hub reads only the main checkout's. The port goes there by
  hand.
- **C9. Two specs had front matter that was not valid YAML**, a value with a colon and no quotes. Fixed.

### No conflict

The roadmap and the TODO list, written in the kit's format since POK-M1, passed its checks as they were, ids included. The
kit's older toolchain (Vite 7, TypeScript 5.9, Vitest 3) runs beside this repository's (Vite 8, TypeScript 7, Vitest 5)
without either seeing the other.
