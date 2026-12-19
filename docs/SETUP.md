# Setup

Reviewed: 2026-12-19

How to get Pokedex running from a fresh clone, and how a version is released.

## Requirements

- **Node.js 24** or later (`engines` in `package.json`).
- **pnpm 11.5** (`packageManager`); `corepack enable pnpm` provides it.
- **Chromium for the smoke tests**, once: `pnpm exec playwright install chromium-headless-shell`.
- **For the workspace's skills only:** the GitHub CLI (gh), signed in as an account that can read the repository.

## Install

```bash
pnpm install
pnpm workspace:install   # the engineering workspace, an install of its own; only to run or check it
```

Neither needs a token: Workspace Wayfinder's tarball is committed in `workspace/vendor/`.

## Configure

The app has nothing to configure. The workspace's skills read GitHub as the account `WAYFINDER_GH_USER` names, in the
environment or in `.env` (git-ignored):

```bash
echo 'WAYFINDER_GH_USER=<login>' >> .env
pnpm --dir workspace exec wayfinder github   # checks gh, the account, and that it can read this repository
```

The ports are the project's block on the machine that develops it, 4310-4319: 4310 the app (`vite.config.ts`), 4314 the
workspace (`workspace/src/workspace.config.mts`).

## Run

```bash
pnpm dev             # the app, http://127.0.0.1:4310
pnpm workspace:dev   # the engineering workspace, http://127.0.0.1:4314
```

On Lean both run under the Zirlyn workspace hub instead (`hub start pokedex web`, `hub start pokedex workspace`), reached
at `https://lean.tail4b6ff1.ts.net:4310` and `:4314`. To try a branch, serve its worktree on the same port with
`--checkout` (the [README](../README.md)).

To see the app without what it kept from PokeAPI, clear the site's data in the browser.

## Test

```bash
pnpm check             # everything below, in order
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test              # unit tests
pnpm test:e2e          # smoke tests, against the build (14312) and the dev server (14313)
pnpm workspace:check   # the workspace: reviews, documents, skills, features, Platform Docs
```

The smoke tests mock PokeAPI from `e2e/fixtures/`, so they run offline.

## Build

```bash
pnpm build             # into dist/
pnpm workspace:build   # the workspace, into workspace/dist/
```

## Release

> **Not generated yet.** No release or deploy step was found: no workflow, no release tags, and `package.json` is private.
> **To fill:** POK-M6.1 publishes every push to `main` to GitHub Pages; then run `document-repo`.
