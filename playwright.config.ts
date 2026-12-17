// Browser smoke tests: `pnpm test:e2e`.
//
// Two targets: the production build on 14312, the app as built and served, and the dev server on 14313, which runs
// React's StrictMode path (effects twice). One-off test servers take ports above 11000, the project's block 4310-4319
// shifted by 10000, never the block itself, and are not in the hub's manifest (~/.claude/CLAUDE.md). The dev server
// people use, on 4310, is left alone. PokeAPI is mocked from e2e/fixtures, so the tests run offline.

import { defineConfig, devices } from '@playwright/test';

export const E2E_PORTS = { built: 14312, dev: 14313 } as const;

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'built', use: { baseURL: `http://127.0.0.1:${E2E_PORTS.built}` } },
    { name: 'dev', use: { baseURL: `http://127.0.0.1:${E2E_PORTS.dev}` } },
  ],
  webServer: [
    {
      command: `pnpm build && pnpm exec vite preview --host 127.0.0.1 --port ${E2E_PORTS.built} --strictPort`,
      url: `http://127.0.0.1:${E2E_PORTS.built}/`,
      reuseExistingServer: false,
      timeout: 180_000,
    },
    {
      // --bypass-lock: Vite 8 refuses a second dev server per checkout, and the hub's (4310) may be serving this one.
      command: `pnpm exec vite --host 127.0.0.1 --port ${E2E_PORTS.dev} --strictPort --bypass-lock`,
      url: `http://127.0.0.1:${E2E_PORTS.dev}/`,
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
