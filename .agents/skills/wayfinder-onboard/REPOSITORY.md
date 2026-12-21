# Wayfinder Onboard: Pokedex

The choices of the onboarding run on 2026-12-19 (Workspace Wayfinder 0.6.0, POK-M3.1), for the next run to start from.
Upgraded to 0.7.0 on 2026-12-21: new worktrees leave the workspace out, by a git hook that `pnpm workspace:install`
puts in place in each clone.
What the kit and this repository disagreed on is in `docs/specs/2026-12-19-workspace-wayfinder-install-design.md`.

| Setting | Proposed | From |
| --- | --- | --- |
| `product` | `"Pokedex"` | README.md's title |
| `title` | `"Pokedex Workspace"` | the product |
| `workspace folder` | `"workspace"` | package.json's wayfinder.config (wayfinder init chose it) |
| `exclusions` | `[".prettierignore: add workspace/"]` | the repository's tools that would take the folder (§3 step 3) |
| `repository.url` | `"https://github.com/SalientForm/pokedex"` | the origin remote (git@salientform-github:SalientForm/pokedex.git), its SSH host resolved by ssh -G |
| `areas.audit.idPrefix` | `"POK"` | the initials of pokedex; ask the user to confirm |
| `areas.readme.sections` | `[]` | no README below the root |
| `content.readmes` | `["README.md"]` | the root README and the sections |
| `areas.readme.description` | `"The repository README, rendered from source."` | the sections |

## Shape

- A single-package pnpm repository: no workspaces, no monorepo tool, no CI yet (POK-M6.1). Branch `main`.
- `POK` has been the prefix since POK-M1.1, before the install.
- No Tailwind: the workspace uses the kit's compiled stylesheet.
- GitHub is read as `abductedMind` (`WAYFINDER_GH_USER` in the git-ignored `.env`, one per worktree).

## Ports

4314, in the project's block 4310-4319 (the machine's port table, in the Zirlyn repository), Tailscale Serve `:4314`. It
is in the hub's manifest, `workspace-hub.json`, which git ignores on this machine, so it exists only in the main
checkout. A build is verified on the one-off port 14314. The app is on 4310, which `links` and `origins.product` name.

## The folder left out of the repository's tools

| Tool | Where |
| --- | --- |
| Prettier | `.prettierignore`: `/workspace`, and `/.agents` and `/.claude` for the kit's skills, which are not in its style |
| ESLint | `eslint.config.mjs` `ignores`: the same three |
| Vitest | `vite.config.ts` `test.exclude`: `workspace/**` |
| TypeScript | nothing: the root `tsconfig.json` has an explicit `include` |
| pnpm | nothing: the repository has no workspace globs |

## Areas

- **API** is a placeholder: the app has no API of its own (it reads PokeAPI).
- **Features**, **Platform Docs** and the feature audit are generated.

## Checks

`pnpm check` ends with `pnpm workspace:check`. There is no CI yet; whether POK-M6.1's workflow runs it is to be asked then.
