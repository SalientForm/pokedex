import { useSelector } from 'react-redux';
import PokemonSummaryCard from '../pokemon/summary-card/pokemon-summary-card';
import styles from './pokedex.module.scss';
import PokedexSearch from './search/pokedex-search';
import { selectPokemonIndexEntities, selectSelectedPokemonId } from './state/pokemon-index/pokemon-index.slice';
import type { PokemonViewHistoryEntity } from './state/pokemon-view-history/pokemon-view-history.slice';
import PokedexViewHistory from './view-history/pokedex-view-history';
import { usePageNavigate } from '../common/hooks/usePageNavigate';

export function Pokedex() {
  const pokemonId$ = useSelector(selectSelectedPokemonId);
  const lastViewed = useSelector(selectPokemonIndexEntities)[pokemonId$];

  const navigate = usePageNavigate();
  const onSelectHistoryItem = (viewHistoryItem: PokemonViewHistoryEntity) => {
    onSelectPokemon(viewHistoryItem.pokemonId);
  };

  const onSelectPokemon = (pokemonId: number) => {
    navigate(`/pokemon/detail/${pokemonId}`);
  };

  return (
    <div className={styles['container']}>
      <PokedexSearch />
      <div className={'ms-3 flex-shrink-0 d-flex flex-column justify-content-start'}>
        {lastViewed ? (
          <div data-page-part='last-viewed'>
            <PokemonSummaryCard
              pokemon={lastViewed}
              onClick={onSelectPokemon}
              className={'mb-2'}
              title={'Last viewed'}
            />
          </div>
        ) : null}
        <PokedexViewHistory onClickViewHistoryItem={onSelectHistoryItem} pagePart='history-pokedex' />
      </div>
    </div>
  );
}

export default Pokedex;
