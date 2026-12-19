---
title: View history
status: live
summary: The Pokemon opened so far, the latest first, each one click away.
sources: ['src/app/pokedex/view-history/**', 'src/app/pokedex/state/pokemon-view-history/**', 'src/app/pokemon/sprite/sprite-url.ts', src/app/pokedex/pokedex.tsx]
platformDoc: docs/platform/10-search.md#last-viewed-and-view-history
roadmap: [POK-M4.1]
---

A trail of where one has been, always at the side of the page.

## Why it exists

Looking up one Pokemon leads to another, and the interesting one was often three steps back. Comparing two means going
to and fro between them.

## What the user wants from it

- To return to a Pokemon seen a moment ago without searching again.
- To switch back and forth between a few of them.
- To pick up where they left off when they return to the search.

## What using it is like

Every Pokemon opened joins the top of a list beside the page, with a hint of its picture. Opening one again moves it back to the top
rather than listing it twice. On the search page the latest also has a card of its own. Reloading the page
starts the list afresh.
