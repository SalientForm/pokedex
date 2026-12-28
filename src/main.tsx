import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { rootStore } from './app/state/root-store';
import App from './app/app';
import { applyTransitionClasses } from './app/proto/transitions';

applyTransitionClasses();

const root = createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <Provider store={rootStore}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
);
