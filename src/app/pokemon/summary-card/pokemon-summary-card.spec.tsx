import { fireEvent, render, screen } from '@testing-library/react';
import PokemonSummaryCard from './pokemon-summary-card';

describe('PokemonSummaryCard', () => {
  it('shows the name and number from the index, and passes the id when clicked', () => {
    const onClick = vi.fn();
    render(<PokemonSummaryCard pokemon={{ id: 25, name: 'pikachu', url: '' }} title='Last viewed' onClick={onClick} />);
    expect(screen.getByText('Last viewed')).toBeInTheDocument();
    expect(screen.getByText('#0025')).toBeInTheDocument();
    fireEvent.click(screen.getByText('pikachu'));
    expect(onClick).toHaveBeenCalledWith(25);
  });
});
