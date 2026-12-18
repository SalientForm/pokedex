import { createContext } from 'react';
import type { Pokemon } from '../../../pokeapi/model';

export const PokemonContext = createContext<Pokemon | undefined>(undefined);

/** Whether the Pokemon asked for failed to load, for components that say so. */
export const PokemonStatusContext = createContext<{ isError: boolean }>({ isError: false });
