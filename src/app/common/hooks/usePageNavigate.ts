import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';

const section = (path: string) => path.split('/').filter(Boolean)[0] ?? '';

/**
 * `navigate`, with a view transition when the path leaves the current page (`/pokedex/…` to `/pokemon/…` or back):
 * the page's parts leave in turn, then the next page's arrive in turn (`src/styles/page-transitions.scss`). Within a
 * page, such as previous and next, nothing animates. A browser without the View Transitions API changes at once.
 */
export function usePageNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (to: string) => {
      const leaves = section(to) !== section(pathname);
      navigate(to, leaves ? { viewTransition: true } : undefined);
    },
    [navigate, pathname]
  );
}
