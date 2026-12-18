import { fireEvent, render, screen } from '@testing-library/react';
import PokemonSprite from './pokemon-sprite';

describe('PokemonSprite', () => {
  it('shows a placeholder until the sprite at the address built from the id has loaded', () => {
    render(<PokemonSprite pokemonId={25} name='pikachu' />);
    const image = screen.getByRole('img', { name: 'pikachu' });
    expect(image).toHaveAttribute('src', expect.stringMatching(/sprites\/pokemon\/25\.png$/));
    expect(screen.getByTestId('sprite-placeholder')).toBeInTheDocument();
    fireEvent.load(image);
    expect(screen.queryByTestId('sprite-placeholder')).toBeNull();
  });

  it('says so when there is no sprite', () => {
    render(<PokemonSprite pokemonId={10264} name='koraidon-limited-build' />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByTitle('No image of koraidon-limited-build')).toHaveTextContent('?');
  });
});
