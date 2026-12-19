# Skills

Reviewed: 2026-12-19

The agent skills this repository keeps: a skill is a written procedure an agent (or a person) follows for one kind
of task. This repository keeps no skills of its own; the Workspace Wayfinder skills it installs are listed below.
Skills from a vendor, a plugin or the user's machine are not listed here.

## Wayfinder skills collection

Installed from `@salientform/workspace-wayfinder` by `pnpm workspace:sync`, which keeps them equal to the kit's;
this repository's own rules for one sit beside it in its `REPOSITORY.md`.

| Skill | What it does | Repository rules |
| --- | --- | --- |
| `assess-api` | Builds the API area's consumer registry from an OpenAPI document; the area is a placeholder here, as there is no HTTP API. | — |
| `assess-audit` | Reviews every markdown file, keeps the roadmap, the architecture document's stack and the spec ledger true, and runs the audit check. | [REPOSITORY.md](../.agents/skills/assess-audit/REPOSITORY.md) |
| `assess-feature-audit` | Finds dead code, unused exports and orphaned features, and keeps the feature audit. | [REPOSITORY.md](../.agents/skills/assess-feature-audit/REPOSITORY.md) |
| `assess-features` | Builds the feature catalogue (`docs/features/`), the route mirror and the tests mapped to features. | [REPOSITORY.md](../.agents/skills/assess-features/REPOSITORY.md) |
| `assess-platform-docs` | Drafts and refreshes plain-language pages about the product (`docs/platform/`). | [REPOSITORY.md](../.agents/skills/assess-platform-docs/REPOSITORY.md) |
| `assess-workspace` | Builds the About manifest and keeps the About area true to the config, the checks and the skills. | — |
| `document-repo` | Writes and refreshes the eight documents of the document set in `docs/`. | — |
| `todo` | Adds, lists, reorders, plans and drops entries in `docs/TODO.md`. | — |
| `wayfinder-onboard` | Installs the workspace, or turns an area into a placeholder and back. | [REPOSITORY.md](../.agents/skills/wayfinder-onboard/REPOSITORY.md) |
