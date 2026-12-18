import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { EvolutionChain, PokemonSpecies } from '../../../pokeapi/model';
import { POKEAPI_BASE_URL, pokeApiFetch } from '../../../pokeapi/pokeapi-fetch';

/** A Pokemon species' evolution chain: the species, then the chain it names. Not shown yet (POK-M5). */
export const pokemonEvolutionChainApi = createApi({
  reducerPath: 'pokemonEvolutionChainApi',
  baseQuery: fetchBaseQuery({ baseUrl: POKEAPI_BASE_URL, fetchFn: pokeApiFetch }),
  endpoints: (builder) => ({
    fetchEvolutionChainBySpecies: builder.query<EvolutionChain, string>({
      async queryFn(pokemonSpeciesName, _queryApi, _extraOptions, fetchWithBQ) {
        const speciesResponse = await fetchWithBQ(`pokemon-species/${pokemonSpeciesName}`);
        if (speciesResponse.error) {
          return { error: speciesResponse.error as FetchBaseQueryError };
        }
        const species = speciesResponse.data as PokemonSpecies;
        const evolutionChainResponse = await fetchWithBQ(species.evolution_chain.url);
        return evolutionChainResponse.error
          ? { error: evolutionChainResponse.error as FetchBaseQueryError }
          : { data: evolutionChainResponse.data as EvolutionChain };
      },
    }),
  }),
});

export const { useFetchEvolutionChainBySpeciesQuery } = pokemonEvolutionChainApi;
