import type { PropsWithChildren } from 'react';
import { PokemonContext, PokemonStatusContext } from './pokemon-context';
import { useFetchPokemonByIdQuery } from './pokemon.service';

export interface PokemonProviderProps extends PropsWithChildren {
  /** The Pokemon to provide; 0 or undefined provides none. It is fetched unless already cached. */
  pokemonId?: number;
}

export const PokemonProvider = (props: PokemonProviderProps) => {
  const pokemonId = props.pokemonId ?? 0;
  // `data` keeps the previous Pokemon while the next one loads, which the detail page's image crossfade relies on.
  const { data: pokemon, isFetching, isError } = useFetchPokemonByIdQuery(pokemonId, { skip: pokemonId === 0 });

  return (
    <PokemonStatusContext.Provider value={{ isLoading: isFetching && !pokemon, isError }}>
      <PokemonContext.Provider value={pokemon}>{props.children}</PokemonContext.Provider>
    </PokemonStatusContext.Provider>
  );
};
