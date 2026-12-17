import { renderInDataRouter } from '../../test/render-in-data-router';
import type { PokedexDispatch } from '../state/root-store';
import { rootStore } from '../state/root-store';
import Pokemon from './pokemon';

describe('Pokemon', () => {
  it('should render successfully', () => {
    rootStore.dispatch = vi.fn() as PokedexDispatch;
    const { baseElement } = renderInDataRouter(<Pokemon />, {
      path: '/pokemon/detail/:id',
      initialEntry: '/pokemon/detail/1',
    });
    expect(baseElement).toBeTruthy();
  });
});
