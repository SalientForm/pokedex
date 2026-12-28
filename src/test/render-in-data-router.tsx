import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { rootStore } from '../app/state/root-store';

/**
 * Renders `element` with the app's store inside a data router at `path`, as the app does. A data router is needed by
 * `navigate`'s `viewTransition` option (through `usePageNavigate`), which `MemoryRouter` does not provide.
 */
export function renderInDataRouter(
  element: ReactElement,
  { path = '/', initialEntry }: { path?: string; initialEntry?: string } = {}
) {
  const router = createMemoryRouter([{ path, element }], { initialEntries: [initialEntry ?? path] });
  return render(
    <Provider store={rootStore}>
      <RouterProvider router={router} />
    </Provider>
  );
}
