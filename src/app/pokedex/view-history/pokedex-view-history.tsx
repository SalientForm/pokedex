import styles from './pokedex-view-history.module.scss';
import { useSelector } from 'react-redux';
import type { PokemonViewHistoryEntity } from '../state/pokemon-view-history/pokemon-view-history.slice';
import { selectAllPokemonViewHistory } from '../state/pokemon-view-history/pokemon-view-history.slice';
import PokemonViewHistoryItem from './item/pokemon-view-history-item';

export function PokedexViewHistory(props: {
  onClickViewHistoryItem: (viewHistoryItem: PokemonViewHistoryEntity) => void;
  /** The column's name as a part of its page, for the page transitions (`src/styles/page-transitions.scss`). */
  pagePart?: string;
}) {
  const viewHistory$ = useSelector(selectAllPokemonViewHistory);
  const message = viewHistory$.length === 0 ? '(No history available.)' : '';

  return (
    <div className={styles['container']} data-page-part={props.pagePart}>
      <div className={styles['title']}>View History</div>
      <div className={styles['historyItems']}>
        {viewHistory$.map((i) => (
          <PokemonViewHistoryItem
            key={i.id}
            onClick={props.onClickViewHistoryItem}
            viewHistoryItem={i}
          ></PokemonViewHistoryItem>
        ))}
        {message ? <div className={'pt-2'}>{message}</div> : ''}
      </div>
    </div>
  );
}

export default PokedexViewHistory;
