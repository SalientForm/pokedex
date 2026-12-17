import { act, render, screen } from '@testing-library/react';
import { PreloadedImage } from './preloaded-image';

// jsdom never loads images: this stand-in lets each test say when an image loads or fails.
const images: FakeImage[] = [];
class FakeImage {
  src = '';
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor() {
    images.push(this);
  }
}
const settle = (src: string, outcome: 'load' | 'error') =>
  act(() => {
    images
      .filter((image) => image.src === src)
      .forEach((image) => (outcome === 'load' ? image.onload : image.onerror)?.());
  });

describe('PreloadedImage', () => {
  beforeEach(() => {
    images.length = 0;
    vi.stubGlobal('Image', FakeImage);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('shows the image once it has loaded, and the previous one beside it while the next loads', async () => {
    const { rerender } = render(<PreloadedImage src='a.png' alt='a' title='a' />);
    expect(screen.queryByAltText('a')).toBeNull();
    await settle('a.png', 'load');
    expect(screen.getByAltText('a')).toBeInTheDocument();

    rerender(<PreloadedImage src='b.png' alt='b' title='b' />);
    expect(screen.getByAltText('a')).toBeInTheDocument();
    expect(screen.queryByAltText('b')).toBeNull();
    await settle('b.png', 'load');
    expect(screen.getByAltText('b')).toBeInTheDocument();
  });

  it('shows nothing for an image that fails, and tries it again the next time', async () => {
    const { unmount } = render(<PreloadedImage src='broken.png' alt='broken' title='broken' />);
    await settle('broken.png', 'error');
    expect(screen.queryByAltText('broken')).toBeNull();
    unmount();

    const before = images.length;
    render(<PreloadedImage src='broken.png' alt='broken' title='broken' />);
    expect(images.length).toBeGreaterThan(before);
    await settle('broken.png', 'load');
    expect(screen.getByAltText('broken')).toBeInTheDocument();
  });
});
