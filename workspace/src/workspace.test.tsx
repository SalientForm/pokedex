/**
 * The instance suite: the properties Workspace Wayfinder proves of every installed workspace, here over this one (the
 * kit's README, "The instance suite", says what each proves and what to do when one fails). The folder's `check` runs
 * it, so `workspace:check` does. Rendered by `wayfinder sync`, and the next sync undoes an edit: a rule of the
 * repository's own belongs in the hooks file's `extraChecks`.
 */
// jest-dom's matchers, imported here rather than as Vitest's setupFiles, which resolve from the folder's parent.
import '@testing-library/jest-dom/vitest';
import path from 'node:path';
import { describeInstance } from '@salientform/workspace-wayfinder/testing';
import settings from './workspace.config.mts';
import { ABOUT_MANIFEST } from './about-manifest';
import { routeTree } from './router';
import { workspace } from './workspace';

describeInstance({
  workspace,
  routeTree,
  settings,
  manifest: ABOUT_MANIFEST,
  // The repository root, where every path of the config starts: the suite lists the config's folders from it.
  repoRoot: path.resolve(import.meta.dirname, '..', '..'),
});
