import { useCallback, useMemo } from 'react';
import { Card } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { usePageNavigate } from '../../../common/hooks/usePageNavigate';
import PokemonSummaryCard from '../../../pokemon/summary-card/pokemon-summary-card';
import { selectPokemonIndexFuse } from '../../state/pokemon-index/pokemon-index.slice';
import styles from './pokedex-search-result.module.scss';

export interface PokedexSearchResultProps {
  searchText: string;
}

export function PokedexSearchResult(props: PokedexSearchResultProps) {
  const navigate = usePageNavigate();
  const fuse = useSelector(selectPokemonIndexFuse);
  const searchResults$ = useMemo(() => fuse.search(props.searchText, { limit: 25 }), [fuse, props.searchText]);

  const handleClickPokemonCard = useCallback(
    (pokemonId: number) => {
      navigate(`/pokemon/detail/${pokemonId}`);
    },
    [navigate]
  );

  return (
    <Card className={styles['container']} data-page-part='results'>
      <div className={styles['content']}>
        <div className={`${styles['title']}`}>Search Results</div>
        <div className={`${styles['results']}`}>
          {searchResults$.map((result) => (
            <PokemonSummaryCard
              key={result.item.id}
              pokemon={result.item}
              onClick={handleClickPokemonCard}
              className={'p-2 m-2'}
              rolloverEffect={true}
            />
          ))}
          {searchResults$.length === 0 ? <div>(No results found.)</div> : null}
        </div>
      </div>
    </Card>
  );
}

export default PokedexSearchResult;
