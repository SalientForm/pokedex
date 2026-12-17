import { useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { RouterProvider } from 'react-router/dom';
import { fetchAllPokemonIndex, selectPokemonIndexState } from './pokedex/state/pokemon-index/pokemon-index.slice';
import { pokedexRouter } from './routing/root-router-config';
import type { PokedexDispatch } from './state/root-store';

export function App() {
  const dispatch = useDispatch<PokedexDispatch>();
  const { loadingStatus, error } = useSelector(selectPokemonIndexState);
  // Load the whole index up front: PokeAPI v2 has no fuzzy search.
  useEffect(() => {
    dispatch(fetchAllPokemonIndex());
  }, [dispatch]);

  if (loadingStatus === 'error') {
    return (
      <div className='m-3' role='alert'>
        <p>The Pokédex could not be loaded from PokeAPI{error ? ` (${error})` : ''}.</p>
        <Button variant='dark' onClick={() => dispatch(fetchAllPokemonIndex())}>
          Try again
        </Button>
      </div>
    );
  }
  if (loadingStatus !== 'loaded') {
    return (
      <div className='m-3' role='status'>
        Loading the Pokédex…
      </div>
    );
  }

  return <RouterProvider router={pokedexRouter} />;
}

export default App;
