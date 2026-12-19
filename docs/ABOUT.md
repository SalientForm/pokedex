# About Pokedex

Reviewed: 2026-12-19

Pokedex is a Pokédex in the browser, for anyone who wants to look up a Pokemon: a fuzzy search over every name, a page
for each Pokemon with its picture and abilities, and a history of the ones viewed. It reads
[PokeAPI](https://pokeapi.co/) directly and has no server of its own. The app was started in 2023 as a small React
project, and was brought up to date in December 2026.

## State

- **Version:** 0.1.0 (`package.json`); no release tags.
- **Released or deployed:** not deployed; GitHub Pages is planned (POK-M6.1). On the machine that develops it, the
  workspace hub serves it on port 4310 over Tailscale.
- **Licence:** MIT ([LICENSE](../LICENSE)). The engineering workspace in `workspace/` runs on Workspace Wayfinder,
  which is proprietary to SalientForm: the MIT licence does not cover the kit's tarball in `workspace/vendor/`, nor its
  skills in `.agents/skills/`.

## The documents

Each name links its document; a placeholder file says so in its row.

| Document | Holds |
| --- | --- |
| [SKILLS.md](SKILLS.md) | the agent skills this repository keeps |
| [ARCHITECTURE.md](ARCHITECTURE.md) | how it is built: layout, stack, running it, deployment, planned migrations |
| [ROADMAP.md](ROADMAP.md) | planned work: milestones, phases and their order |
| [FEATURES.md](FEATURES.md) | what it does: the feature catalogue, one file per feature |
| [TODO.md](TODO.md) | ideas and small items not yet planned |
| [SETUP.md](SETUP.md) | how to install, configure, run, test, build and release it |
| [ISSUES.md](ISSUES.md) | known problems and limits, with workarounds and what would fix them |

## Elsewhere

- [README.md](../README.md): what the app does in brief, how to run it, and its scripts.
- [The code audit](specs/2026-12-17-code-audit-design.md): what was found and decided in December 2026, with why.
