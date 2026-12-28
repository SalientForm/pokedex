import { useContext } from 'react';
import { Badge, Card } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { formatPokemonNumber } from '../../common/helpers';
import { PreloadedImage } from '../../common/components/preloaded-image/preloaded-image';
import type { Pokemon } from '../../pokeapi/model';
import { PokemonContext, PokemonStatusContext } from '../state/pokemon/pokemon-context';
import styles from './pokemon-detail.module.scss';
import {
  selectNextPokemonId,
  selectPokemonIndexEntities,
  selectPreviousPokemonId,
} from '../../pokedex/state/pokemon-index/pokemon-index.slice';

const getAbilities = (pokemon: Pokemon) => {
  return pokemon.abilities
    ?.filter((i) => !i.is_hidden)
    .map((item) => (
      <Badge key={item.ability.name} bg='secondary' className={styles[`badge`]}>
        {item.ability.name}
      </Badge>
    ));
};

const getBestImage = (pokemon$: Pokemon) => {
  return (
    pokemon$?.sprites?.other?.home.front_default ||
    pokemon$?.sprites?.other?.['official-artwork']?.front_default ||
    pokemon$?.sprites?.front_default ||
    ''
  );
};

function LoadedDetail({ pokemon }: { pokemon: Pokemon }) {
  const image = getBestImage(pokemon);
  return (
    <>
      <div className={styles['primary-image']}>
        {image === '' ? (
          <div key={pokemon.id} className={styles['image-missing']}>
            <div className={styles['image-missing-text']}>?</div>
            <div className={styles['image-missing-image']}></div>
          </div>
        ) : (
          <PreloadedImage src={image} alt={pokemon.name} title={pokemon.name} />
        )}
      </div>
      <div className={styles['pokemon-detail']}>
        <span className={styles['pokemon-detail-title']}>Abilities</span>
        <div className={styles['detail-abilities']}>{getAbilities(pokemon)}</div>
      </div>
    </>
  );
}

/** The loaded detail's shape, while it loads. */
function DetailPlaceholder() {
  return (
    <div role='status' className={`${styles['detail-placeholder']} placeholder-glow`}>
      <span className='visually-hidden'>Loading…</span>
      <div className={styles['primary-image']}>
        <span className={`placeholder ${styles['image-placeholder']}`} />
      </div>
      <div className={styles['pokemon-detail']}>
        <span className={styles['pokemon-detail-title']}>Abilities</span>
        <div className={styles['detail-abilities']}>
          <span className={`placeholder ${styles['badge-placeholder']}`} />
        </div>
      </div>
    </div>
  );
}

/** `pokemonId` is the Pokemon asked for; its name is known from the index before its details have loaded. */
export function PokemonDetail({ pokemonId }: { pokemonId: number }) {
  const { isError } = useContext(PokemonStatusContext);
  const loadedPokemon = useContext(PokemonContext);
  // Until the details of the Pokemon asked for arrive, the context holds the one before it; not if they never will.
  const pokemon$ = isError ? undefined : loadedPokemon;
  const indexItem = useSelector(selectPokemonIndexEntities)[pokemonId];
  const navigate = useNavigate();
  const nextIndex = useSelector(selectNextPokemonId);
  const previousIndex = useSelector(selectPreviousPokemonId);
  const titled = pokemon$ ?? indexItem;

  return (
    <Card className={styles['container']} data-page-part='detail'>
      <div className={styles['title']}>
        {titled ? `${titled.name} ${formatPokemonNumber(titled.id)}` : 'Pokemon Detail'}
      </div>
      <div className={`w-100 d-flex flex-row overflow-scroll h-100 flex-grow-1`}>
        <div
          onClick={() => navigate(`/pokemon/detail/${previousIndex}`)}
          className={`${styles['increment']} ${styles['previous']}`}
        >
          <i className='bi bi-chevron-left'></i>
        </div>
        <div className={styles['detail-summary']} data-page-part='detail-summary'>
          {pokemon$ ? (
            <LoadedDetail pokemon={pokemon$} />
          ) : isError ? (
            <div className={styles['detail-message']} role='alert'>
              This Pokemon could not be loaded.
            </div>
          ) : (
            <DetailPlaceholder />
          )}
        </div>
        <div
          onClick={() => navigate(`/pokemon/detail/${nextIndex}`)}
          className={`${styles['increment']} ${styles['next']}`}
        >
          <i className='bi bi-chevron-right'></i>
        </div>
      </div>
    </Card>
  );
}

export default PokemonDetail;
