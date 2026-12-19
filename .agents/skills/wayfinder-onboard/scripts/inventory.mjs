#!/usr/bin/env node
/**
 * The inventory of an older workspace, before this release is installed over it (this skill's "Over an existing
 * workspace"): every file and root entry of the older install, in four groups. Kept: the config, the hooks file, the
 * registries and every other file the config names, the reviews, the document set and each skill's REPOSITORY.md.
 * Rendered: what wayfinder sync writes, rewrites or deletes, and the root scripts wayfinder init --over replaces.
 * Removed: what the older install left that this release does not use. Asked: what needs the user's answer. The rules
 * are the kit's (check/inventory.mjs).
 *
 * Usage (from the repository root, after wayfinder init --over):
 *   node .agents/skills/wayfinder-onboard/scripts/inventory.mjs [--json]
 *
 * It writes nothing and exits 0. Show the user the list and remove nothing until they agree to it. On a folder that
 * has its own install already, it says this is an upgrade and how to do it.
 */
import { kit } from './kit.mjs';

const { repoRoot } = await kit('check/index.mjs');
const { loadRepository } = await kit('check/sync.mjs');
const { inventory, inventoryLines } = await kit('check/inventory.mjs');

let repository;
try {
  repository = await loadRepository(repoRoot);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
const result = inventory({ root: repoRoot, ...repository });
if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
else for (const line of inventoryLines(result)) console.log(line);
