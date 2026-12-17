import { renderInDataRouter } from '../../../test/render-in-data-router';
import PokemonDetail from './pokemon-detail';

describe('PokemonDetail', () => {
  it('should render successfully', () => {
    const { baseElement } = renderInDataRouter(<PokemonDetail />);
    expect(baseElement).toBeTruthy();
  });
});
