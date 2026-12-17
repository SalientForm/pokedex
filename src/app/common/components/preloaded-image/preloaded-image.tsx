import { useEffect, useState } from 'react';
import styles from './preloaded-image.module.scss';

interface PreloadedImageProps {
  src: string;
  alt: string;
  title: string;
}

interface PreloadItem {
  src: string;
  success: boolean;
}

interface ImageLoader {
  loadedImages: Record<string, Promise<PreloadItem> | PreloadItem>;
  load: (src: string) => Promise<PreloadItem> | PreloadItem;
}

const imagePreloader: ImageLoader = {
  loadedImages: {},
  load: (src: string) => {
    if (!imagePreloader.loadedImages[src]) {
      return (imagePreloader.loadedImages[src] = new Promise<PreloadItem>((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          const result = { src, success: true };
          imagePreloader.loadedImages[src] = result;
          resolve(result);
        };
        // A failed image is forgotten, so the next time it is shown it is tried again.
        img.onerror = () => {
          delete imagePreloader.loadedImages[src];
          resolve({ src, success: false });
        };
      }));
    }
    return imagePreloader.loadedImages[src];
  },
};

interface ShownImages {
  /** The image asked for; shown, fading in, once it has loaded. */
  current?: PreloadedImageProps;
  /** The one before it, fading out. */
  previous?: PreloadedImageProps;
  loaded: boolean;
}

const isLoaded = (src: string) => {
  const item = imagePreloader.loadedImages[src];
  return !!item && !(item instanceof Promise) && item.success;
};

/** An image that fades in once loaded, over the previous one fading out. */
export function PreloadedImage(props: PreloadedImageProps) {
  const [shown, setShown] = useState<ShownImages>({ loaded: false });

  // A new src: the shown image becomes the previous one (adjusting state while rendering, as React recommends).
  if (props.src !== shown.current?.src) {
    setShown({ current: props, previous: shown.current, loaded: isLoaded(props.src) });
  }

  useEffect(() => {
    const result = imagePreloader.load(props.src);
    if (!(result instanceof Promise)) {
      return;
    }
    let active = true;
    result.then(({ src, success }) => {
      if (active) {
        setShown((s) => (s.current?.src === src ? { ...s, loaded: success } : s));
      }
    });
    return () => {
      active = false;
    };
  }, [props.src]);

  const image = (image: PreloadedImageProps, isCurrent: boolean) => (
    <img
      key={image.src}
      className={`${styles['image']} ${styles[isCurrent ? 'image-in' : 'image-out']}`}
      title={image.title}
      alt={image.alt}
      src={image.src}
    />
  );

  return (
    <div className={`${styles['container']}`}>
      {shown.loaded && shown.current ? image(shown.current, true) : null}
      {shown.previous && shown.previous.src !== shown.current?.src ? image(shown.previous, false) : null}
    </div>
  );
}
