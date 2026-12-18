import { screen } from '@testing-library/react';
import { renderInDataRouter } from '../../../test/render-in-data-router';
import { fetchAllPokemonIndex } from '../../pokedex/state/pokemon-index/pokemon-index.slice';
import type { Pokemon } from '../../pokeapi/model';
import { rootStore } from '../../state/root-store';
import { PokemonContext, PokemonStatusContext } from '../state/pokemon/pokemon-context';
import PokemonDetail from './pokemon-detail';

const pikachu = {
  id: 25,
  name: 'pikachu',
  abilities: [{ is_hidden: false, slot: 1, ability: { name: 'static', url: '' } }],
} as unknown as Pokemon;

const renderDetail = (pokemonId: number, pokemon: Pokemon | undefined, isError = false) =>
  renderInDataRouter(
    <PokemonStatusContext.Provider value={{ isError }}>
      <PokemonContext.Provider value={pokemon}>
        <PokemonDetail pokemonId={pokemonId} />
      </PokemonContext.Provider>
    </PokemonStatusContext.Provider>
  );

describe('PokemonDetail', () => {
  beforeAll(() => {
    const index = [
      { id: 25, name: 'pikachu', url: '' },
      { id: 133, name: 'eevee', url: '' },
    ];
    rootStore.dispatch(fetchAllPokemonIndex.fulfilled(index, ''));
  });

  it('names the Pokemon from the index while its details load', () => {
    renderDetail(25, undefined);
    expect(screen.getByText('pikachu #0025')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Loading…');
  });

  it('shows the abilities once loaded', () => {
    renderDetail(25, pikachu);
    expect(screen.getByText('static')).toBeInTheDocument();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('when a Pokemon fails to load, names it and does not show the one before it', () => {
    renderDetail(133, pikachu, true);
    expect(screen.getByText('eevee #0133')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('could not be loaded');
    expect(screen.queryByText('static')).toBeNull();
  });
});
