import { renderInDataRouter } from '../../test/render-in-data-router';
import Pokedex from './pokedex';

vi.mock('./search/pokedex-search');
vi.mock('./view-history/pokedex-pokemon-view-history');

describe('Pokedex', () => {
  it('should render successfully', () => {
    const { baseElement } = renderInDataRouter(<Pokedex />, { path: '/pokedex/search' });
    expect(baseElement).toBeTruthy();
  });
});
