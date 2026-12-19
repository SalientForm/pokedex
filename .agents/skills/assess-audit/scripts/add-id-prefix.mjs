#!/usr/bin/env node
/**
 * Adds the repository's id prefix (areas.audit.idPrefix, or --prefix <P>) to the ids its documents carry without one:
 * `M12.3` becomes `<P>-M12.3`, `X2` `<P>-X2` and TODO `#7` `<P>-7`. Run once at the onboarding, after idPrefix is set,
 * in a repository whose documents use bare ids; the kit's checks refuse a bare id.
 *
 * The rule (check/id-prefix.mjs, and docs/formats.md, "Adding the prefix"): an id is rewritten exactly where the
 * kit's parsers read one, and nothing else changes:
 *  - the roadmap: milestone and phase headings, Sequence items, the ID cells of Completed and Outside the roadmap, and
 *    the whole ids in a phase's Depends on list
 *  - the TODO list: entry headings (`## #7 Title` becomes `## <P>-7 Title`)
 *  - the architecture document: a Stack summary Ref that is a milestone or phase id, a Planned migrations bullet's id
 *  - each spec and plan (specDirs): its `**Milestone:**` line
 *  - each review: its front matter's `tracked` items; each feature: its front matter's `roadmap` items
 *  - and a link's anchor to a heading it renamed, in any markdown file
 * Only a whole bare id in one of those places changes: an id that already has the prefix is left (a second run
 * changes nothing), and one with another prefix, or a place holding something else, is named for a person. Prose
 * is never rewritten, since no check reads it and "M1" in a sentence may be something else: the run counts what reads
 * like a bare id there, and --prose lists it, to rewrite by hand.
 *
 * Without --write it is a dry run: per file, how many ids it would change, then the total.
 *
 * Usage (from the repository root): node .agents/skills/assess-audit/scripts/add-id-prefix.mjs [--prefix <P>] [--write] [--prose]
 */
import { kit } from './kit.mjs';

const { runAddIdPrefix } = await kit('check/id-prefix.mjs');

try {
  await runAddIdPrefix();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
