import type { PokedexFeatureState } from '../../../state/pokedex-feature-state';
import {
  fetchAllPokemonIndex,
  pokemonIndexActions,
  pokemonIndexAdapter,
  pokemonIndexReducer,
  selectNextPokemonId,
  selectPreviousPokemonId,
} from './pokemon-index.slice';

describe('pokemonIndex reducer', () => {
  it('should handle initial state', () => {
    const expected = pokemonIndexAdapter.getInitialState({
      loadingStatus: 'not loaded',
      error: '',
      selected: 0,
    });

    expect(pokemonIndexReducer(undefined, { type: '' })).toEqual(expected);
  });

  it('should handle fetchAllPokemonIndex', () => {
    let state = pokemonIndexReducer(undefined, fetchAllPokemonIndex.pending(''));

    expect(state).toEqual(
      expect.objectContaining({
        loadingStatus: 'loading',
        error: '',
        entities: {},
      })
    );

    const mockPokemonIndex = { id: 1, name: 'name', url: 'url' };

    state = pokemonIndexReducer(state, fetchAllPokemonIndex.fulfilled([mockPokemonIndex], ''));

    expect(state).toEqual(
      expect.objectContaining({
        loadingStatus: 'loaded',
        error: '',
        entities: { 1: mockPokemonIndex },
      })
    );

    state = pokemonIndexReducer(state, fetchAllPokemonIndex.rejected(new Error('Uh oh'), ''));

    expect(state).toEqual(
      expect.objectContaining({
        loadingStatus: 'error',
        error: 'Uh oh',
        entities: { 1: mockPokemonIndex },
      })
    );
  });
});

describe('previous and next', () => {
  const index = [1, 2, 1025, 10001, 10002].map((id) => ({ id, name: `p${id}`, url: '' }));
  const stateAt = (selected: number) => {
    let pokemonIndex = pokemonIndexReducer(undefined, fetchAllPokemonIndex.fulfilled(index, ''));
    pokemonIndex = pokemonIndexReducer(pokemonIndex, pokemonIndexActions.setSelectedPokemon(selected));
    return { pokemonIndex } as unknown as PokedexFeatureState;
  };

  it('step through species and wrap at both ends', () => {
    expect(selectNextPokemonId(stateAt(1))).toBe(2);
    expect(selectNextPokemonId(stateAt(1025))).toBe(1);
    expect(selectPreviousPokemonId(stateAt(1))).toBe(1025);
    expect(selectPreviousPokemonId(stateAt(2))).toBe(1);
  });

  it('leave an alternate form for the species around it', () => {
    expect(selectNextPokemonId(stateAt(10001))).toBe(1);
    expect(selectPreviousPokemonId(stateAt(10002))).toBe(1025);
  });
});
