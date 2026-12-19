#!/usr/bin/env node
/**
 * Drift check for the workspace About area: the prose files and the About manifest, both named by areas.about
 * of the workspace config (found through the root package.json wayfinder.config), against the areas that config
 * lists. The rules are the kit's (check/about.mjs).
 *
 * Fails when:
 *  - a configured area (other than About) has no prose file
 *  - a prose file is neither an area nor overview, shell or skills, or one of those three is missing
 *  - a prose file has no front-matter `title:` or `summary:`
 *  - a script the check script (areas.about.checkScript) runs belongs to a skill that is not in ABOUT_SKILLS
 *  - an ABOUT_SKILLS skill has no SKILL.md under areas.about.skillsDir, or one of its scripts does not exist
 *  - a `file:` the manifest names does not exist
 *  - ABOUT_REVIEWED_AT fails the date rule
 *  - the workspace config still has a Monitor area, which the kit dropped in 0.3.0
 *  - an installed kit skill differs from the kit's, or the app differs from what `wayfinder sync` renders, or the
 *    workspace folder holds a file that is neither the kit's nor a skill's: run workspace:sync
 *
 * Usage (from the repository root): node .agents/skills/assess-workspace/scripts/check-about.mjs
 */
import { kit } from './kit.mjs';

const { runCheck } = await kit('check/run.mjs');

await runCheck('about');
