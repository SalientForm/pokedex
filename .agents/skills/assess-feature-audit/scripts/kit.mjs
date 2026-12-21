/**
 * How a skill's scripts find the kit. The kit is installed in the workspace folder, not at the repository's root, so
 * a script in the skills directory cannot import it by its bare name. Each skill with scripts carries a copy of this
 * file as `scripts/kit.mjs`, and its scripts import the kit through it:
 *
 *   import { kit } from './kit.mjs';
 *   const { runCheck } = await kit('check/run.mjs');
 *
 * It walks up from its own folder to the first package.json that names `wayfinder.config` (the repository's root, or
 * a hosted folder's), or that is the kit's own (the kit's repository, where the skills are the kit's source). From the
 * workspace folder the config's path names (`<ws>/src/workspace.config.mts`), it resolves the kit's package.json as
 * Node would: the folder's `node_modules`, then each folder above. So the folder's own install, an install from before
 * 0.5.0 (the kit at the root) and a hosted folder (its one link to the kit's checkout) all resolve.
 *
 * Node's own modules only, and the same file in every skill: a test fails when a copy differs from this one.
 */
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KIT_NAME = '@salientform/workspace-wayfinder';

/** The workspace folder from the config's path: `<ws>/src/<config>` gives `<ws>`. */
function workspaceFolder(config) {
  const parts = config.replace(/\\/g, '/').split('/').filter((p) => p !== '' && p !== '.');
  return parts.length >= 3 && parts[parts.length - 2] === 'src' ? parts.slice(0, -2).join('/') : path.posix.dirname(config);
}

/** The kit's directory, found from `from` (default this file's folder). Throws, saying what to run, when there is none. */
export function kitRoot(from = path.dirname(fileURLToPath(import.meta.url))) {
  for (let dir = path.resolve(from); ; dir = path.dirname(dir)) {
    const file = path.join(dir, 'package.json');
    if (existsSync(file)) {
      const pkg = JSON.parse(readFileSync(file, 'utf8'));
      if (pkg.name === KIT_NAME) return dir;
      if (typeof pkg.wayfinder?.config === 'string') {
        const ws = path.join(dir, workspaceFolder(pkg.wayfinder.config));
        try {
          return path.dirname(createRequire(path.join(ws, 'package.json')).resolve(`${KIT_NAME}/package.json`));
        } catch {
          // A worktree leaves the folder out but for its launcher (the worktree hook, WW-M2.1): no install helps there.
          if (existsSync(path.join(ws, 'run.mjs')) && !existsSync(path.join(ws, 'package.json')))
            throw new Error('this worktree leaves the workspace out: run this in the main checkout, or bring the workspace back (node <workspace folder>/run.mjs dev says how)');
          throw new Error('the workspace is not installed: run pnpm workspace:install');
        }
      }
    }
    if (path.dirname(dir) === dir)
      throw new Error(`no package.json names wayfinder.config above ${from}: this repository does not run Workspace Wayfinder yet`);
  }
}

/** The kit's module at `subpath` (`check/run.mjs`), imported. Where there is no kit, says why and exits 1. */
export async function kit(subpath) {
  let root;
  try {
    root = kitRoot();
  } catch (error) {
    console.error(`wayfinder: ${error.message}`);
    process.exit(1);
  }
  return import(pathToFileURL(path.join(root, subpath)).href);
}
