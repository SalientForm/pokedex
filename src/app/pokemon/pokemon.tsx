import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PokemonProvider } from './state/pokemon/pokemon-provider';
import {
  pokemonIndexActions,
  selectPokemonIndexEntities,
  selectSelectedPokemonId,
} from '../pokedex/state/pokemon-index/pokemon-index.slice';
import type { PokemonViewHistoryEntity } from '../pokedex/state/pokemon-view-history/pokemon-view-history.slice';
import { addPokemonViewHistoryItemByPokemonId } from '../pokedex/state/pokemon-view-history/pokemon-view-history.slice';
import PokedexViewHistory from '../pokedex/view-history/pokedex-view-history';
import type { PokedexDispatch } from '../state/root-store';
import PokemonDetail from './detail/pokemon-detail';
import styles from './pokemon.module.scss';
import { useNavigate, useParams } from 'react-router';
import { useDelayNavigate } from '../common/hooks/useDelayNavigate';
import { slowFactor, usesViewTransitions } from '../proto/transitions';

/**
 * The detail page: `/pokemon/detail/:id`, or `/pokemon/detail` for the last viewed Pokemon (#1 before any).
 * An id that is not in the index goes to `/pokemon/detail`.
 */
export function Pokemon() {
  const { id: pokemonIdUrlParam } = useParams();
  const selectedPokemonId = useSelector(selectSelectedPokemonId);
  const indexEntities = useSelector(selectPokemonIndexEntities);
  // The id in the URL comes first; it must be a Pokemon in the index.
  const paramId = pokemonIdUrlParam === undefined ? undefined : Number(pokemonIdUrlParam);
  const paramIsValid = paramId !== undefined && Number.isInteger(paramId) && indexEntities[paramId] !== undefined;
  const pokemonId = paramIsValid ? paramId : selectedPokemonId || 1;
  const dispatch = useDispatch<PokedexDispatch>();
  const navigate = useNavigate();

  const [delayNavigationStatus] = useDelayNavigate(225 * slowFactor, 'pokemon', !usesViewTransitions);

  useEffect(() => {
    if (!paramIsValid) {
      navigate(`/pokemon/detail/${pokemonId}`, { replace: true });
      return;
    }
    dispatch(pokemonIndexActions.setSelectedPokemon(pokemonId));
    dispatch(addPokemonViewHistoryItemByPokemonId(pokemonId));
  }, [paramIsValid, navigate, pokemonId, dispatch]);

  const onClickViewHistoryItem = (viewHistoryItem: PokemonViewHistoryEntity) => {
    navigate(`/pokemon/detail/${viewHistoryItem.pokemonId}`);
  };

  return (
    <div
      data-vt-page='pokemon'
      className={`${styles['container']}` + (delayNavigationStatus === 'pending' ? ` ${styles['exit']}` : ``)}
    >
      <PokemonProvider pokemonId={pokemonId}>
        <PokemonDetail pokemonId={pokemonId} />
      </PokemonProvider>
      <div className='flex-grow-0 d-flex flex-column'>
        <PokedexViewHistory
          onClickViewHistoryItem={onClickViewHistoryItem}
          vtPart='history-pokemon'
        ></PokedexViewHistory>
      </div>
    </div>
  );
}

export default Pokemon;
