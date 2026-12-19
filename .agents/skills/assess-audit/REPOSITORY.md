# Assess Audit: Pokedex

This repository's rules for the skill, from its first run on 2026-12-19.

| Setting | Proposed | From |
| --- | --- | --- |
| `areas.audit.specDirs` | `["docs/specs","docs/plans"]` | 3 documents with a spec or plan state |
| `areas.audit.phaseKinds` | `["feature","infrastructure","migration"]` | the defaults, the roadmap format's kinds |
| `areas.audit.todoAreas` | `["app"]` | the Area: values docs/TODO.md uses |
| `areas.audit.todoSources` | `["idea","user"]` | the Source: values of docs/TODO.md that are not paths |
| `areas.audit.ignore` | `[]` | no fixture or scratch directory holds markdown |

- **`todoAreas`** also lists `docs` and `repo`, for entries about the documents and the tooling, and **`todoSources`**
  `feature-audit:`, for the feature audit's `todo` findings.
- **`specDirs`** and **`ignore`** are the kit's defaults, so the config leaves them out.
- **The phases end with the owner's UAT** before the next one starts. A phase's spec stays `under-review` until then;
  the commit after the UAT makes it `implemented`, with its evidence, and moves the phase to Completed.
- **Specs and plans are kept** once implemented.
- The kit's skills have one directory review, `docs/reviews/.agents/skills/_directory.review.md`.
