---
title: Search
status: live
summary: Find any Pokemon by typing something close to its name.
routes: [/pokedex/search]
sources: ['src/app/pokedex/pokedex.*', 'src/app/pokedex/search/**', 'src/app/pokedex/state/pokemon-index/**', 'src/app/pokemon/summary-card/**', 'src/app/pokemon/sprite/**', 'src/app/pokeapi/pokeapi-fetch*', src/app/state/pokeapi.model.ts, 'src/app/common/hooks/**', src/app/common/helpers.ts]
platformDoc: docs/platform/10-search.md#finding-a-pokemon
roadmap: [POK-M2.2]
---

The quickest way from a half-remembered name to the right Pokemon.

## Why it exists

There are more than a thousand Pokemon, and their names are easy to misspell. A list that long is no use to scroll, and
a search that wants the exact spelling fails just when it is needed.

## What the user wants from it

- To find a Pokemon without knowing how its name is spelled.
- To recognise it at a glance, by its picture.
- To see results while typing, without waiting or flicker.
- To find the special forms too, not only the numbered Pokemon.

## What using it is like

Typing a few letters brings up cards of the closest matches, each with a picture, a name and a number. The cards settle as
the name gets longer, and a click opens the Pokemon. The last search is still there on the next visit. After a first visit
it works even while the service the names come from is down.
