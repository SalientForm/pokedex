import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { rootStore } from '../../../state/root-store';
import { fetchAllPokemonIndex } from '../../state/pokemon-index/pokemon-index.slice';
import PokedexSearchResult from './pokedex-search-result';

const renderResult = (searchText: string) =>
  render(
    <Provider store={rootStore}>
      <MemoryRouter>
        <PokedexSearchResult searchText={searchText} />
      </MemoryRouter>
    </Provider>
  );

describe('PokedexSearchResult', () => {
  beforeAll(() => {
    rootStore.dispatch(fetchAllPokemonIndex.fulfilled([{ id: 25, name: 'pikachu', url: '' }], ''));
  });

  it('shows a card for each match, from the index alone', () => {
    renderResult('pikachoo');
    expect(screen.getByText('#0025')).toBeInTheDocument();
  });

  it('says when nothing matches', () => {
    renderResult('zzzz');
    expect(screen.getByText('(No results found.)')).toBeInTheDocument();
  });
});
