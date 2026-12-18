import { formatPokemonNumber } from '../../../common/helpers';
import { getSpriteUrl } from '../../../pokemon/sprite/sprite-url';
import type { PokemonViewHistoryEntity } from '../../state/pokemon-view-history/pokemon-view-history.slice';
import styles from './pokemon-view-history-item.module.scss';

export interface ViewHistoryItemProps {
  viewHistoryItem: PokemonViewHistoryEntity;
  onClick: (viewHistoryItem: PokemonViewHistoryEntity) => void;
}

export function PokemonViewHistoryItem({ viewHistoryItem, onClick }: ViewHistoryItemProps) {
  const title = `${viewHistoryItem.name} ${formatPokemonNumber(viewHistoryItem.pokemonId)}`;

  return (
    <div onClick={() => onClick(viewHistoryItem)} title={title} className={styles['container']}>
      <div className={styles['text']}>{title}</div>
      <div
        className={styles['container-background']}
        style={{
          backgroundImage: `url("${getSpriteUrl(viewHistoryItem.pokemonId)}")`,
          backgroundPosition: 'top -20px right -15px',
          backgroundRepeat: 'no-repeat',
        }}
      ></div>
    </div>
  );
}

export default PokemonViewHistoryItem;
