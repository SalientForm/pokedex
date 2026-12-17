import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { rootStore } from '../../state/root-store';

import type { PokemonCardSummaryProps } from './pokemon-summary-card';
import PokemonSummaryCard from './pokemon-summary-card';

const mockProps: PokemonCardSummaryProps = {
  title: 'Pokemon-Name',
  className: 'm-3',
};

describe('PokemonCardSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <Provider store={rootStore}>
        <PokemonSummaryCard {...mockProps} />
      </Provider>
    );
    expect(baseElement).toBeTruthy();
  });
});
