#!/usr/bin/env node
/**
 * Opens every page of the workspace in a browser and prints what went wrong on each: an error in the console, an
 * error the page threw, a request that failed, a page with no main region or heading, or the Not found page. §5 of
 * the onboarding runs it against the dev server, already running on the workspace's port, and against the build:
 *
 *   node <skillsDir>/wayfinder-onboard/scripts/walk-pages.mjs http://127.0.0.1:<port>/   (the base path included)
 *   node <skillsDir>/wayfinder-onboard/scripts/walk-pages.mjs --built <one-off port>
 *
 * The workspace has one port, its dev server's (0.6.0). `--built` serves the folder's build (`workspace:build` first)
 * through Vite's preview on a one-off port above 11000 (the repository's block shifted by 10000, which no config, env
 * file or port ledger records), walks it at the build's base, and stops it: nothing is left running.
 *
 * The pages are the workspace's own (`workspace.validPaths`), read from the app through Vite, so a page the workspace
 * gains is walked without a list kept by hand. The app is the folder of the root package.json's `wayfinder.config`
 * (`<app>/src/workspace.config.mts`), as the onboarding lays it out.
 *
 * Vite is the workspace folder's, from its own install (an install from before 0.5.0 has it at the root). It drives
 * Chromium through a Playwright (`playwright` or `@playwright/test`), which the kit does not install: the repository's
 * own, else the workspace folder's, else the kit's (its checkout, or a hosted workspace's). Where the repository's has
 * no browser downloaded, another one's Chromium is tried with it, then each Chromium in Playwright's browsers folder
 * (the kit's `check/chromium.mjs`); a browser given by hand comes first:
 *
 *   node <skillsDir>/wayfinder-onboard/scripts/walk-pages.mjs <url> --browser <path to chrome>   (or WAYFINDER_CHROMIUM)
 *
 * Exits 0 when every page is clean, 1 on a problem, and 2 when it cannot walk (no Playwright, no browser, no server at
 * the URL): then it lists the pages to open by hand.
 */
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { kit } from './kit.mjs';

const { readRepo, repoRoot } = await kit('check/index.mjs');
const { KIT_ROOT, launchChromium } = await kit('check/chromium.mjs');

const args = process.argv.slice(2);
const at = args.indexOf('--browser');
const executablePath = (at >= 0 ? args[at + 1] : undefined) ?? (process.env.WAYFINDER_CHROMIUM || undefined);
const builtAt = args.indexOf('--built');
const builtPort = builtAt >= 0 ? Number(args[builtAt + 1]) : undefined;
let base = args.find((a, i) => /^https?:\/\//.test(a) && args[i - 1] !== '--browser');
if (Boolean(base) === (builtAt >= 0) || (at >= 0 && !executablePath)) {
  console.error('usage: walk-pages.mjs <url of the running workspace, its base path included> | --built <one-off port> [--browser <path to chrome>]');
  process.exit(2);
}
/** The lowest port a one-off server takes: above 11000, the repository's block shifted by 10000. */
const ONE_OFF_MIN = 11001;
if (builtAt >= 0 && !(Number.isInteger(builtPort) && builtPort >= ONE_OFF_MIN && builtPort <= 65535)) {
  console.error(`--built ${args[builtAt + 1] ?? ''}: a one-off port from ${ONE_OFF_MIN} to 65535, above 11000 (the repository's block shifted by 10000), recorded nowhere`);
  process.exit(2);
}
/** The copy of `name` that `dir` resolves (its node_modules, then each folder above), imported, or undefined. */
async function packageFrom(dir, name) {
  try {
    return await import(pathToFileURL(createRequire(path.join(dir, 'package.json')).resolve(name)).href);
  } catch {
    return undefined;
  }
}
/** The workspace folder: `<app>/src/workspace.config.mts` gives `<app>`. */
function appFolder() {
  const config = JSON.parse(readRepo('package.json')).wayfinder?.config;
  if (typeof config !== 'string') throw new Error('package.json has no wayfinder.config');
  return path.join(repoRoot, path.dirname(path.dirname(config)));
}

/** The workspace's valid paths, from its app through a Vite server that serves nothing. */
async function workspacePaths() {
  const app = appFolder();
  const vite = await packageFrom(app, 'vite');
  if (!vite) throw new Error(`${path.relative(repoRoot, app)} resolves no vite: run pnpm workspace:install`);
  const server = await vite.createServer({
    configFile: path.join(app, 'vite.config.ts'),
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
    // The kit's modules import the `virtual:` ones its plugins serve: Vite has to transform them, not node load them.
    ssr: { noExternal: ['@salientform/workspace-wayfinder'] },
    logLevel: 'error',
  });
  try {
    const { workspace } = await server.ssrLoadModule('/src/workspace.tsx');
    return [...workspace.validPaths].sort();
  } finally {
    await server.close();
  }
}

/** By hand: the URLs to open, and why the script could not. */
function unwalked(reason, urls) {
  console.error(`not walked: ${reason}`);
  console.error(`open each of these ${urls.length} pages yourself, with the browser's console open:`);
  for (const url of urls) console.error(`  ${url}`);
  process.exit(2);
}

/** The build, served by Vite's preview from the workspace folder's install on the one-off port: closed after the walk, or with the process. */
let built;
if (builtAt >= 0) {
  const app = appFolder();
  if (!existsSync(path.join(app, 'dist', 'index.html'))) {
    console.error(`not walked: ${path.relative(repoRoot, app)}/dist has no build: run workspace:build first`);
    process.exit(2);
  }
  const vite = await packageFrom(app, 'vite');
  if (!vite) {
    console.error(`not walked: ${path.relative(repoRoot, app)} resolves no vite: run pnpm workspace:install`);
    process.exit(2);
  }
  try {
    built = await vite.preview({
      configFile: path.join(app, 'vite.config.ts'),
      preview: { port: builtPort, strictPort: true, host: '127.0.0.1' },
      logLevel: 'error',
    });
  } catch (error) {
    console.error(`not walked: the build did not serve on ${builtPort} (${error.message.split('\n')[0]}): pick another one-off port above 11000`);
    process.exit(2);
  }
  base = `http://127.0.0.1:${builtPort}${built.config.base}`;
}
const root = base.endsWith('/') ? base : `${base}/`;
const urls = (await workspacePaths()).map((p) => new URL(p.replace(/^\//, ''), root).href);
/** The Playwright `dir` resolves (`playwright`, else `@playwright/test`), or undefined. */
async function playwrightFrom(dir) {
  // Either package's CommonJS module arrives as `default` when imported.
  for (const name of ['playwright', '@playwright/test']) {
    const m = await packageFrom(dir, name);
    const module = m?.chromium ? m : m?.default;
    if (module?.chromium) return module;
  }
  return undefined;
}
const playwrights = [];
for (const [from, dir] of [['the repository', repoRoot], ['the workspace folder', appFolder()], ['the kit', KIT_ROOT]]) {
  const module = await playwrightFrom(dir);
  if (module && !playwrights.some((p) => p.module === module)) playwrights.push({ from, module });
}

let browser;
try {
  ({ browser } = await launchChromium(playwrights, { executablePath }));
} catch (error) {
  unwalked(
    `Chromium did not start (${error.message}); \`npx playwright install chromium\` installs the repository's, or pass --browser <path to chrome>`,
    urls,
  );
}
const page = await browser.newPage();
const problems = [];
let current = '';
page.on('console', (m) => m.type() === 'error' && problems.push(`${current}: console: ${m.text()}`));
page.on('pageerror', (e) => problems.push(`${current}: page error: ${e.message}`));
page.on('requestfailed', (r) => problems.push(`${current}: request failed: ${r.url()} (${r.failure()?.errorText})`));
try {
  for (const url of urls) {
    current = url;
    try {
      await page.goto(url, { waitUntil: 'networkidle' });
    } catch (error) {
      if (url === urls[0]) unwalked(`${url} did not load (${error.message.split('\n')[0]}): is the server running?`, urls);
      problems.push(`${url}: did not load: ${error.message.split('\n')[0]}`);
      continue;
    }
    const main = page.locator('main');
    if (!(await main.isVisible())) problems.push(`${url}: no main region`);
    else if (!(await main.getByRole('heading').first().isVisible())) problems.push(`${url}: no heading`);
    // The Not found message whole (`No page matches this address.`), not a document that quotes it.
    if ((await main.getByText(/^No [\w -]+ matches this address\.$/).count()) > 0) problems.push(`${url}: the Not found page`);
  }
} finally {
  await browser.close();
  await built?.close();
}
if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) on ${urls.length} pages`);
  process.exit(1);
}
console.log(`pages OK — ${urls.length} pages at ${root}, no console error, page error or failed request`);
