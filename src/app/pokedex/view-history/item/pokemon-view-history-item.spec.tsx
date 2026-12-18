import { fireEvent, render, screen } from '@testing-library/react';
import type { PokemonViewHistoryEntity } from '../../state/pokemon-view-history/pokemon-view-history.slice';
import PokemonViewHistoryItem from './pokemon-view-history-item';

const item: PokemonViewHistoryEntity = { id: '25', name: 'pikachu', viewTimestamp: 123456, pokemonId: 25 };

describe('PokemonViewHistoryItem', () => {
  it('shows the name and number, and passes the item when clicked', () => {
    const onClick = vi.fn();
    render(<PokemonViewHistoryItem onClick={onClick} viewHistoryItem={item} />);
    fireEvent.click(screen.getByText('pikachu #0025'));
    expect(onClick).toHaveBeenCalledWith(item);
  });
});
