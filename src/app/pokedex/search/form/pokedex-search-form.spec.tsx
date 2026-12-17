import { act, fireEvent, render, screen } from '@testing-library/react';
import PokedexSearchForm from './pokedex-search-form';

describe('PokedexSearchForm', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps what is typed, spaces included, and searches once typing pauses, trimmed', () => {
    const handlePokemonSearch = vi.fn();
    render(<PokedexSearchForm handlePokemonSearch={handlePokemonSearch} />);
    act(() => vi.runAllTimers());
    handlePokemonSearch.mockClear();

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'tapu ' } });
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'tapu koko ' } });
    expect(screen.getByRole('textbox')).toHaveValue('tapu koko ');
    expect(handlePokemonSearch).not.toHaveBeenCalled();

    act(() => vi.runAllTimers());
    expect(handlePokemonSearch).toHaveBeenCalledTimes(1);
    expect(handlePokemonSearch).toHaveBeenCalledWith('tapu koko');
  });

  it('starts empty when the stored value is not what it expects', () => {
    localStorage.setItem('544b1b48-6b94-4663-bbd5-bf518731d41b', JSON.stringify({ other: 1 }));
    render(<PokedexSearchForm handlePokemonSearch={() => undefined} />);
    expect(screen.getByRole('textbox')).toHaveValue('');
  });
});
