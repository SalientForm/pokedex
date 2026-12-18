import { act, fireEvent, render, screen } from '@testing-library/react';
import PokedexSearch from './pokedex-search';
import type { PokedexSearchResultProps } from './result/pokedex-search-result';

vi.mock('./result/pokedex-search-result', () => ({
  default: (props: PokedexSearchResultProps) => <div data-testid='result'>{`[${props.searchText}]`}</div>,
}));

const STORAGE_KEY = '544b1b48-6b94-4663-bbd5-bf518731d41b';

describe('PokedexSearch', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps what is typed, spaces included, and searches once typing pauses, trimmed', () => {
    render(<PokedexSearch />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'tapu ' } });
    act(() => vi.advanceTimersByTime(200));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'tapu koko ' } });
    act(() => vi.advanceTimersByTime(200));
    expect(screen.getByRole('textbox')).toHaveValue('tapu koko ');
    expect(screen.getByTestId('result')).toHaveTextContent('[]');

    act(() => vi.runAllTimers());
    expect(screen.getByTestId('result')).toHaveTextContent('[tapu koko]');
  });

  it('searches for the saved text at once, not for nothing first', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ searchText: 'eevee ' }));
    render(<PokedexSearch />);
    expect(screen.getByTestId('result')).toHaveTextContent('[eevee]');
  });

  it('starts empty when the stored value is not what it expects', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ other: 1 }));
    render(<PokedexSearch />);
    expect(screen.getByRole('textbox')).toHaveValue('');
  });
});
