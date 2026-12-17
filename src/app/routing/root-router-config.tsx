import { createBrowserRouter, Navigate } from 'react-router';
import Pokedex from '../pokedex/pokedex';
import Pokemon from '../pokemon/pokemon';
import Root from '../root';
import ErrorPage from './error-page/route-error';

const toSearch = <Navigate to='/pokedex/search' replace={true} />;

export const pokedexRouter = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: toSearch },
      { path: 'pokedex/search', element: <Pokedex /> },
      {
        path: 'pokemon',
        children: [
          { index: true, element: <Navigate to='/pokemon/detail' replace={true} /> },
          { path: 'detail', element: <Pokemon /> },
          { path: 'detail/:id', element: <Pokemon /> },
        ],
      },
      { path: '*', element: toSearch },
    ],
  },
]);
