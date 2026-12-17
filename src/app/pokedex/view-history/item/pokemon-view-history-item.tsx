import { useEffect, useState } from 'react';
import { useFetchPokemonByIdQuery } from '../../../pokemon/state/pokemon/pokemon.service';
import type { PokemonViewHistoryEntity } from '../../state/pokemon-view-history/pokemon-view-history.slice';
import styles from './pokemon-view-history-item.module.scss';

export interface ViewHistoryItemProps {
  viewHistoryItem: PokemonViewHistoryEntity;
  onClick: (viewHistoryItem: PokemonViewHistoryEntity) => void;
}

const getTitle = (viewHistoryItem: PokemonViewHistoryEntity) =>
  `${viewHistoryItem.name} #${viewHistoryItem.pokemonId.toString().padStart(4, '0')}`;

export function PokemonViewHistoryItem(props: ViewHistoryItemProps) {
  const { data: pokemon$ } = useFetchPokemonByIdQuery(props.viewHistoryItem.pokemonId);
  const [backgroundStyle, setBackgroundStyle] = useState<Record<string, string>>({ background: 'none' });

  // The sprite slides in shortly after the item appears; until there is one, there is no background.
  useEffect(() => {
    const sprite = pokemon$?.sprites?.front_default;
    if (!sprite) {
      return;
    }
    const timeout = setTimeout(() => {
      setBackgroundStyle({
        backgroundImage: `url("${sprite}")`,
        backgroundPosition: 'top -20px right -15px',
        backgroundRepeat: 'no-repeat',
      });
    }, 125);
    return () => clearTimeout(timeout);
  }, [pokemon$]);

  return (
    <div
      onClick={() => props.onClick(props.viewHistoryItem)}
      title={getTitle(props.viewHistoryItem)}
      className={styles['container']}
    >
      <div className={styles['text']}>{getTitle(props.viewHistoryItem)}</div>
      <div className={styles['container-background']} style={backgroundStyle}></div>
    </div>
  );
}

export default PokemonViewHistoryItem;
