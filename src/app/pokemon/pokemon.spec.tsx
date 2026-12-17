import { renderInDataRouter } from '../../test/render-in-data-router';
import { rootStore } from '../state/root-store';
import Pokemon from './pokemon';

describe('Pokemon', () => {
  it('should render successfully', () => {
    const dispatch = vi.spyOn(rootStore, 'dispatch').mockImplementation((action) => action as never);
    const { baseElement } = renderInDataRouter(<Pokemon />, {
      path: '/pokemon/detail/:id',
      initialEntry: '/pokemon/detail/1',
    });
    expect(baseElement).toBeTruthy();
    dispatch.mockRestore();
  });
});
