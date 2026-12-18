/**
 * A Pokemon's front sprite, from its id alone. This is the address PokeAPI's own `sprites.front_default` holds. A few
 * forms have no sprite there (on 2026-12-18, eight of 1,351: the Koraidon and Miraidon modes, 10264 to 10271).
 */
export const getSpriteUrl = (pokemonId: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
