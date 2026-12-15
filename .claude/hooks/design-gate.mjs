#!/usr/bin/env node
// PreToolUse (Edit|Write|MultiEdit): no app code until the Trello card is approved
// and has a Figma spec. Enforces the "Pre Hooks" in CLAUDE.md.
// The active card is stored in .claude/current-card by the /start-card command.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readInput, block, relPath, loadEnv } from './lib.mjs';

const GATED = ['app/', 'screens/', 'components/', 'hooks/', 'store/', 'lib/', 'utils/'];
const OK_LISTS = ['Design Approved', 'In Development', 'In Review'];

const input = readInput();
const file = relPath(input.tool_input?.file_path);
if (!GATED.some((p) => file.startsWith(p))) process.exit(0);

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
  url.searchParams.set('fields', 'name,desc');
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

const listName = card.list?.name;
if (!OK_LISTS.includes(listName)) {
  block(`Blocked: card "${card.name}" is in "${listName}". It must be in Design Approved before code is written. Only Erica moves cards there.`);
}
const hasFigma =
  /figma\.com/.test(card.desc || '') || (card.attachments || []).some((a) => /figma\.com/.test(a.url || ''));
if (!hasFigma) {
  block(`Blocked: card "${card.name}" has no Figma spec link. Ask Erica to add one.`);
}
process.exit(0);
