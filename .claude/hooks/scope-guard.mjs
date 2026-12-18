#!/usr/bin/env node
// PreToolUse (Edit|Write|MultiEdit|Bash): stay inside the active card's lane.
// One job: which folders this kind of card may change, and "the agent never applies SQL".
// (Whether the card is approved is design-gate's job, not this hook's.)
//
// /start-card writes .claude/current-card-scope as {"labels": ["UI"]}. No file = no lane to enforce.
//   UI    -> app, screens, components, constants, hooks, utils  (screens on sample data; no store, lib, or SQL)
//   Logic -> store, hooks, utils, lib, app, screens             (wires real data in; no components, tokens, or SQL)
//   Data  -> supabase/ and lib                                  (SQL is written here, but never applied by Claude)
// A card with no label counts as UI. A card with several labels gets the union of their lanes.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readInput, block, relPath } from './lib.mjs';

const LANES = {
  UI: ['src/app/', 'src/screens/', 'src/components/', 'src/constants/', 'src/hooks/', 'src/utils/'],
  Logic: ['src/store/', 'src/hooks/', 'src/utils/', 'src/lib/', 'src/app/', 'src/screens/'],
  Data: ['supabase/', 'src/lib/'],
};
const GOVERNED = ['src/', 'supabase/'];

const input = readInput();
const ti = input.tool_input || {};

// 1. Never apply SQL or deploy from a shell: Erica runs migrations herself after approving them.
if (input.tool_name === 'Bash' && ti.command) {
  const cmd = ti.command.replace(/(-m|--message|-b|--body|-t|--title)\s+("[^"]*"|'[^']*')/g, '$1 ""');
  if (
    /\bsupabase\s+(db\s+(push|reset|pull|remote)|migration\s+(up|repair)|link|functions\s+deploy|secrets|projects)\b/.test(cmd) ||
    /\b(psql|pg_dump)\b/.test(cmd)
  ) {
    block('Blocked: Claude proposes SQL but never applies it or touches a live database. Write the migration file, then ask Erica to review and run it.');
  }
  process.exit(0); // shell writes into the app folders are design-gate's concern
}

const file = relPath(ti.file_path);
if (!GOVERNED.some((p) => file.startsWith(p))) process.exit(0);

const scopeFile = join(ROOT, '.claude', 'current-card-scope');
if (!existsSync(scopeFile)) process.exit(0);

let labels = [];
try {
  labels = JSON.parse(readFileSync(scopeFile, 'utf8')).labels || [];
} catch {
  block('Blocked: .claude/current-card-scope is unreadable. Re-run /start-card.');
}
const known = labels.filter((l) => LANES[l]);
const lanes = known.length ? known : ['UI'];
const allowed = [...new Set(lanes.flatMap((l) => LANES[l]))];

if (!allowed.some((p) => file.startsWith(p))) {
  block(
    `Blocked: ${file} is outside this card's lane (${lanes.join(' + ')} cards may change: ${allowed.join(', ')}). ` +
      `If the card really needs it, stop and comment on the Trello card so Erica can split or relabel it.`,
  );
}
process.exit(0);
