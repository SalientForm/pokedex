import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './app';
import * as pokemonIndexSlice from './pokedex/state/pokemon-index/pokemon-index.slice';
import { rootStore } from './state/root-store';

vi.mock('./pokedex/state/pokemon-index/pokemon-index.slice', async () => {
  const actual = await vi.importActual<typeof pokemonIndexSlice>('./pokedex/state/pokemon-index/pokemon-index.slice');
  return {
    ...actual,
    fetchAllPokemonIndex: () => ({
      type: 'pokemonIndex/fetchStatus',
    }),
  };
});

// App renders nothing until the index holds Pokemon #1; seed it as a finished fetch would.
const seedIndex = () =>
  rootStore.dispatch({
    type: 'pokemonIndex/fetchStatus/fulfilled',
    payload: [{ id: 1, name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' }],
  });

const defaultRender = () =>
  render(
    <Provider store={rootStore}>
      <App />
    </Provider>
  );

describe('App', () => {
  it('should render successfully', () => {
    const { baseElement } = defaultRender();
    expect(baseElement).toBeTruthy();
  });

  it('should have a greeting as the title', async () => {
    seedIndex();
    defaultRender();
    expect(await screen.findByText(/Pokédex/i)).toBeTruthy();
  });

  it('should fetch the Pokemon index on mount', () => {
    const dispatch = vi.spyOn(rootStore, 'dispatch');
    defaultRender();
    expect(dispatch).toHaveBeenCalledWith(pokemonIndexSlice.fetchAllPokemonIndex());
    dispatch.mockRestore();
  });

  it('says when the index could not be loaded, and offers to try again', () => {
    rootStore.dispatch({ type: 'pokemonIndex/fetchStatus/rejected', error: { message: '503 Service Unavailable' } });
    defaultRender();
    expect(screen.getByRole('alert')).toHaveTextContent('could not be loaded from PokeAPI (503 Service Unavailable)');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});
