import { useState } from 'react';
import styles from './pokemon-sprite.module.scss';
import { getSpriteUrl } from './sprite-url';

export interface PokemonSpriteProps {
  pokemonId: number;
  name: string;
}

/** A Pokemon's 96px sprite: a placeholder until it loads, and "?" if there is none. Key it by the Pokemon's id. */
export function PokemonSprite({ pokemonId, name }: PokemonSpriteProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');

  if (status === 'failed') {
    return (
      <div className={styles['container']}>
        <div className={styles['missing']} title={`No image of ${name}`}>
          ?
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles['container']} placeholder-glow`}>
      {status === 'loading' ? (
        <span data-testid='sprite-placeholder' className={`placeholder ${styles['placeholder']}`} />
      ) : null}
      <img
        width={96}
        height={96}
        alt={name}
        src={getSpriteUrl(pokemonId)}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('failed')}
        // No broken-image icon or alternative text over the placeholder while it loads.
        style={{ opacity: status === 'loaded' ? 1 : 0 }}
      />
    </div>
  );
}

export default PokemonSprite;
