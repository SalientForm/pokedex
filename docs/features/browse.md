---
title: Browse
status: live
summary: One page per Pokemon, with its picture and abilities, and a step to the one before and after.
routes: [/pokemon/detail, '/pokemon/detail/:id']
sources: ['src/app/pokemon/pokemon.*', 'src/app/pokemon/detail/**', 'src/app/pokemon/state/pokemon/**', 'src/app/common/components/preloaded-image/**', 'src/app/pokedex/state/pokemon-index/**', 'src/app/pokeapi/pokeapi-fetch*', src/app/common/hooks/usePageNavigate.ts, src/styles/page-transitions.scss, src/app/common/helpers.ts]
platformDoc: docs/platform/20-browse.md#what-the-page-shows
roadmap: [POK-M2.2, POK-M4.4]
---

A page to look at one Pokemon properly, and to leaf through the rest from there.

## Why it exists

A search answers "which one is it?". What follows is wanting to see it large, know something about it, and wander on to
its neighbours, the way one leafs through a printed Pokédex.

## What the user wants from it

- A large picture and the facts about one Pokemon, in one place.
- To move to the next or the previous one without going back to the search.
- An address for each Pokemon, to bookmark or share.
- To know at once when something could not be loaded, and to carry on from there.

## What using it is like

The name is there immediately and the picture fades in, replacing the one before it. Arrows on both sides step through
the Pokédex in order, from the last back round to the first. A Pokemon opened before comes up at once, even after a
reload or while the service the data comes from is down.
