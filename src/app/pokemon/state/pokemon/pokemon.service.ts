import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Pokemon } from '../../../pokeapi/model';
import { POKEAPI_BASE_URL, pokeApiFetch } from '../../../pokeapi/pokeapi-fetch';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: POKEAPI_BASE_URL, fetchFn: pokeApiFetch }),
  endpoints: (builder) => ({
    fetchPokemonById: builder.query<Pokemon, number>({
      query: (id) => `pokemon/${id}`,
    }),
  }),
});

export const { useFetchPokemonByIdQuery } = pokemonApi;
