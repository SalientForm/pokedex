# Issues

Reviewed: 2026-12-19

Known problems and limits in what exists today. Each says how to work around it and what would fix it; an issue is
deleted once it is fixed. Ideas and planned work are not issues: they belong in [TODO.md](TODO.md) and
[ROADMAP.md](ROADMAP.md), each linked.

## Much of the app needs a mouse

- **Area:** app
- **Found:** 2026-12-17
- **Workaround:** none by keyboard; a detail page can be opened by its address, `/pokemon/detail/<number>`.
- **Fix:** POK-M2.3

Previous and next, the history's items and the result cards cannot be reached by keyboard and have no name for a screen
reader; the search box has only a placeholder ([the audit](specs/2026-12-17-code-audit-design.md), D8).

## The page is too wide for a phone

- **Area:** app
- **Found:** 2026-12-17
- **Workaround:** use a wide window, or turn the phone sideways and scroll.
- **Fix:** POK-M2.4

The body has a fixed minimum width of 58rem and the page is laid out in columns (the audit, D10).

## The view history is lost on reload

- **Area:** app
- **Found:** 2026-12-17
- **Workaround:** none; the Pokemon themselves are kept, so opening one again is quick.
- **Fix:** POK-M4.2

The history is held in memory only, and grows without limit while the page is open. POK-M4.2 keeps it in the browser,
the 20 most recent (decided in POK-M4.1).

## Eight Pokemon have no picture

- **Area:** app
- **Found:** 2026-12-18
- **Workaround:** none needed; their cards show "?".
- **Fix:** none here: PokeAPI has no sprite for them.

Koraidon's and Miraidon's alternate modes (#10264 to #10271) have no sprite at PokeAPI.
