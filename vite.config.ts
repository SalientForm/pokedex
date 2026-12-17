import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';

// Ports 4310-4319 are this project's block (~/.claude/CLAUDE.md, the Zirlyn block ledger).
// Remote access goes through Tailscale Serve (https://lean.tail4b6ff1.ts.net:4310).
export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 4310, strictPort: true, allowedHosts: ['lean.tail4b6ff1.ts.net'] },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // Unit tests only; the smoke tests in e2e/ run under Playwright (pnpm test:e2e).
    exclude: [...configDefaults.exclude, 'e2e/**', '.worktrees/**', 'workspace/**'],
  },
});
