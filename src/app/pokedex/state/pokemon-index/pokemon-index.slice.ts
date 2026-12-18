import type { EntityState, PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit';
import Fuse from 'fuse.js';
import { getIdFromUrl } from '../../../common/helpers';
import { POKEMON_INDEX_URL, pokeApiFetch } from '../../../pokeapi/pokeapi-fetch';
import type { PokeApiListResponse } from '../../../state/pokeapi.model';
import type { PokedexFeatureState } from '../../../state/pokedex-feature-state';

export const POKEMON_INDEX_FEATURE_KEY = 'pokemonIndex';

/*
 * Update these interfaces according to your requirements.
 */
export interface PokemonIndexEntity {
  id: number;
  name: string;
  url: string;
}

export interface PokemonIndexState extends EntityState<PokemonIndexEntity, number> {
  loadingStatus: 'not loaded' | 'loading' | 'loaded' | 'error';
  error: string;
  selected: number;
}

export const pokemonIndexAdapter = createEntityAdapter<PokemonIndexEntity>();

/**
 *
 */
export const fetchAllPokemonIndex = createAsyncThunk('pokemonIndex/fetchStatus', async () => {
  const response = await pokeApiFetch(POKEMON_INDEX_URL);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`.trim());
  }
  const responseBody: PokeApiListResponse<PokemonIndexEntity[]> = await response.json();
  return (responseBody.results ?? []).map((pokemonIndex) => ({ ...pokemonIndex, id: getIdFromUrl(pokemonIndex.url) }));
});

export const initialPokemonIndexState: PokemonIndexState = pokemonIndexAdapter.getInitialState({
  loadingStatus: 'not loaded',
  error: '',
  // 0 until a Pokemon is viewed; the Browse page then starts at #1.
  selected: 0,
  ids: [],
  entities: {},
});

export const pokemonIndexSlice = createSlice({
  name: POKEMON_INDEX_FEATURE_KEY,
  initialState: initialPokemonIndexState,
  reducers: {
    setSelectedPokemon(state, action: PayloadAction<number>) {
      state.selected = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllPokemonIndex.pending, (state: PokemonIndexState) => {
        state.loadingStatus = 'loading';
        state.error = '';
      })
      .addCase(
        fetchAllPokemonIndex.fulfilled,
        (state: PokemonIndexState, action: PayloadAction<PokemonIndexEntity[]>) => {
          pokemonIndexAdapter.setAll(state, action.payload);
          state.loadingStatus = 'loaded';
        }
      )
      .addCase(fetchAllPokemonIndex.rejected, (state: PokemonIndexState, action) => {
        state.loadingStatus = 'error';
        state.error = action.error.message ?? '';
      });
  },
});

/*
 * Export reducer for store configuration.
 */
export const pokemonIndexReducer = pokemonIndexSlice.reducer;

export const pokemonIndexActions = pokemonIndexSlice.actions;

const { selectIds, selectAll, selectEntities } = pokemonIndexAdapter.getSelectors();

export const selectPokemonIndexState = (rootState: PokedexFeatureState): PokemonIndexState =>
  rootState[POKEMON_INDEX_FEATURE_KEY] as PokemonIndexState;

export const selectAllPokemonIndex = createSelector(selectPokemonIndexState, selectAll);
export const selectPokemonIndexIds = createSelector(selectPokemonIndexState, selectIds);

export const selectPokemonIndexEntities = createSelector(selectPokemonIndexState, selectEntities);

/** One fuzzy-search index over every Pokemon name, built again only when the index changes. */
export const selectPokemonIndexFuse = createSelector(
  selectAllPokemonIndex,
  (pokemonIndex) =>
    new Fuse(pokemonIndex, {
      keys: ['name'],
      findAllMatches: false,
      threshold: 0.4,
      distance: 3,
    })
);

export const selectPokemonIndexItemById = (pokemonId: number) =>
  createSelector(selectPokemonIndexEntities, (entities) => {
    return entities[pokemonId];
  });

export const selectSelectedPokemonId = createSelector(selectPokemonIndexState, (state) => state.selected);

/** PokeAPI numbers a species' default Pokemon by its Pokedex number, and alternate forms from 10001. */
export const FIRST_FORM_ID = 10001;

/** The Pokedex numbers in the index, in order: what previous and next step through (forms are found by search). */
export const selectSpeciesPokemonIds = createSelector(selectPokemonIndexIds, (ids) =>
  ids.filter((id) => id < FIRST_FORM_ID).sort((a, b) => a - b)
);

export const selectPreviousPokemonId = createSelector(
  selectSelectedPokemonId,
  selectSpeciesPokemonIds,
  (currentId, ids) => ids.findLast((id) => id < currentId) ?? ids[ids.length - 1]
);

export const selectNextPokemonId = createSelector(
  selectSelectedPokemonId,
  selectSpeciesPokemonIds,
  (currentId, ids) => ids.find((id) => id > currentId) ?? ids[0]
);
