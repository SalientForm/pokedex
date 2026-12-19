#!/usr/bin/env node
/**
 * The workspace's launcher (Workspace Wayfinder renders this file with `wayfinder sync`): the repository's root
 * scripts call it, `node <folder>/run.mjs <command> [args...]`, so the workspace folder installs and runs on its own,
 * whichever package manager the repository uses.
 *
 *   install            pnpm install in this folder
 *   sync               wayfinder sync, from this folder's install
 *   dev, build, ...    this folder's package.json script of that name
 *
 * Node's own modules only: it runs before anything is installed. It stops, saying what to do, when pnpm is missing
 * (the folder pins the pnpm in its package.json) and, for every command but `install`, when the folder is not
 * installed yet, and for every command but `install` and `sync` while the folder has no app (no `vite.config.ts`, which
 * the first sync writes), so Vite never serves on its default port. Otherwise it runs the command in this folder with the arguments given, and exits with its code.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = path.dirname(fileURLToPath(import.meta.url));
// On Windows pnpm is a .cmd file, which runs only through a shell.
const shell = process.platform === 'win32';
const pnpm = (args, options = {}) => spawnSync('pnpm', args, { cwd: folder, shell, ...options });

const [command, ...args] = process.argv.slice(2);
if (!command) {
  console.error('usage: node run.mjs install|sync|<script> [args...]');
  process.exit(1);
}

// 1. pnpm, at the version the folder's package.json pins.
const pinned = /^pnpm@([^+]+)/.exec(JSON.parse(readFileSync(path.join(folder, 'package.json'), 'utf8')).packageManager ?? '')?.[1] ?? 'latest';
const probe = pnpm(['--version'], { stdio: 'ignore' });
if (probe.error || probe.status !== 0) {
  console.error(`Workspace Wayfinder installs and runs its workspace with pnpm ${pinned}, which this machine does not have.`);
  console.error('Install it in one of these ways, then run this again:');
  console.error(`  npm install -g pnpm@${pinned}`);
  console.error('  corepack enable pnpm        (on a Node that ships corepack)');
  console.error('  https://pnpm.io/installation');
  process.exit(1);
}

// 2. The folder's install: a fresh clone has none until `workspace:install` runs once.
if (command !== 'install' && !existsSync(path.join(folder, 'node_modules'))) {
  console.error('the workspace is not installed: run pnpm workspace:install');
  process.exit(1);
}

// 3. The app: before the onboarding's first sync the folder has no vite.config.ts, and Vite would serve on its default
// port, outside the repository's ports. Only install and sync run until then.
if (command !== 'install' && command !== 'sync' && !existsSync(path.join(folder, 'vite.config.ts'))) {
  console.error('the workspace has no app yet: run the wayfinder-onboard skill, which writes the config and runs workspace:sync');
  process.exit(1);
}

// 4. The command, in the folder.
const run = command === 'install' ? ['install', ...args] : command === 'sync' ? ['exec', 'wayfinder', 'sync', ...args] : ['run', command, ...args];
const result = pnpm(run, { stdio: 'inherit' });
if (result.error) {
  console.error(`run.mjs: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 1);
