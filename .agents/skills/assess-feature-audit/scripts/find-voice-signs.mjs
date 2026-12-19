#!/usr/bin/env node
/**
 * Lists the plain signs of a feature told in the wrong voice: in each feature file (areas.features.directory, when the
 * Features area is generated; otherwise the sections of docs/FEATURES.md), a missing or old section, and repository
 * paths, code names and exit codes in the prose. A feature is the user's side; the technical side is a README's
 * (docs/formats.md in the kit, "The document set"). The rules are the kit's (check/voice-signs.mjs).
 *
 * Usage (from the repository root): node .agents/skills/assess-feature-audit/scripts/find-voice-signs.mjs
 *
 * It always exits 0: the voice is a judgment. Read each file it names before recording a `voice` finding.
 */
import { kit } from './kit.mjs';

const { loadWorkspaceSettings, repoRoot } = await kit('check/index.mjs');
const { printVoiceSigns } = await kit('check/voice-signs.mjs');

printVoiceSigns(await loadWorkspaceSettings(), repoRoot);
