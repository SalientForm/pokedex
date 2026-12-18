import { formatPokemonNumber } from '../../../common/helpers';
import type { PokemonIndexEntity } from '../../../pokedex/state/pokemon-index/pokemon-index.slice';
import PokemonSprite from '../../sprite/pokemon-sprite';
import styles from './pokemon-summary-detail.module.scss';

/** Sprite, name and number: all known from the index, so nothing is fetched for them. */
export function PokemonSummaryDetail({ pokemon }: { pokemon: PokemonIndexEntity }) {
  return (
    <div className={styles['container']}>
      <PokemonSprite key={pokemon.id} pokemonId={pokemon.id} name={pokemon.name} />
      <div className={styles['card-title']}>
        <div className={styles['name']}>{pokemon.name}</div>
        <div>{formatPokemonNumber(pokemon.id)}</div>
      </div>
    </div>
  );
}

export default PokemonSummaryDetail;
