#!/usr/bin/env node
// PreToolUse (Edit|Write|MultiEdit|Bash): no app code until the Trello card is approved
// (and, for UI cards, has a Figma spec; see scripts/lib/card-ready.mjs). Enforces the "Pre Hooks" in CLAUDE.md.
// The active card is stored in .claude/current-card by the /start-card command.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readInput, block, relPath, loadEnv } from './lib.mjs';
import { isReady } from '../../scripts/lib/card-ready.mjs';
import { writesToSrc } from './shell-writes.mjs';

const GATED = ['src/'];

const input = readInput();
let file = relPath(input.tool_input?.file_path);
if (input.tool_name === 'Bash') {
  // Shell commands count too, when they write, move, or delete files under src/.
  if (!writesToSrc(input.tool_input?.command, ROOT)) process.exit(0);
  file = 'src/ (shell command)';
} else if (!GATED.some((p) => file.startsWith(p))) {
  process.exit(0);
}

const cardFile = join(ROOT, '.claude', 'current-card');
if (!existsSync(cardFile)) {
  block(
    `Blocked: no active Trello card. Run /start-card <cardId> first. ` +
      `Code in ${file} needs a card in Design Approved with a Figma spec linked.`,
  );
}
const cardId = readFileSync(cardFile, 'utf8').trim();

const { TRELLO_API_KEY: key, TRELLO_TOKEN: token } = { ...loadEnv(), ...process.env };
if (!key || !token) block('Blocked: Trello credentials missing from .env, so the design gate cannot verify the card.');

let card;
try {
  const url = new URL(`https://api.trello.com/1/cards/${cardId}`);
  url.searchParams.set('fields', 'name,desc,labels');
  url.searchParams.set('list', 'true');
  url.searchParams.set('attachments', 'true');
  url.searchParams.set('key', key);
  url.searchParams.set('token', token);
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Trello answered ${res.status}`);
  card = await res.json();
} catch (err) {
  block(`Blocked: could not verify card ${cardId} (${err.message}). The gate fails closed on purpose.`);
}

const { ready, reason } = isReady(card);
if (!ready) block(`Blocked: ${reason}`);
process.exit(0);
