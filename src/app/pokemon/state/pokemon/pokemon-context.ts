import { createContext } from 'react';
import type { Pokemon } from '../../../pokeapi/model';

export const PokemonContext = createContext<Pokemon | undefined>(undefined);

/** Whether the provided Pokemon is still loading or failed to load, for components that say so. */
export const PokemonStatusContext = createContext<{ isLoading: boolean; isError: boolean }>({
  isLoading: false,
  isError: false,
});
