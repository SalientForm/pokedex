import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// The instance suite (src/workspace.test.tsx), over the app's own Vite config: its wayfinder() plugins serve the
// content the suite reads. These settings stay out of vite.config.ts, so a repository whose Vitest projects take every
// Vite config never takes the workspace's. No setupFiles here, as Vitest resolves a bare name there from the folder's
// parent, so it finds a host's own jest-dom, which Vite's fs.allow then refuses. The suite imports jest-dom itself,
// resolved by Vite from the folder's own install.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.tsx'],
      // The kit imports the virtual modules its Vite plugins serve, so it runs through Vite, never Node's own loader.
      server: { deps: { inline: ['@salientform/workspace-wayfinder'] } },
    },
  }),
);
