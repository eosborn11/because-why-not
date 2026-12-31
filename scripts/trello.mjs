// Small Trello helper (no dependencies). Reads TRELLO_API_KEY and TRELLO_TOKEN from .env.
// Run with: node --env-file=.env scripts/trello.mjs <command>
//
// Commands:
//   whoami                                   Show which Trello account the key/token belong to.
//   setup-board                              Create the public "because-why-not" board with the workflow lists.
//   cards                                    List every open card, grouped by list.
//   create-card "<List>" "<Name>" ["<Desc>"] Create a card.
//   move-card <cardId> "<List>"              Move a card to another list.
//   comment <cardId> "<Text>"                Comment on a card.
//   rename-card <cardId> "<New name>"         Rename a card.
//   describe-card <cardId> "<Description>"   Replace a card's description.
//   attach-url <cardId> <url> ["<name>"]     Attach a link (for example a Figma frame) to a card.
//   archive-card <cardId>                    Archive a card.
//   card-status <cardId>                     Show list, labels and Figma links; exits 1 if not ready to build.
//   create-labels                            Create the UI / Logic / Data / Security labels.
//   label-card <cardId> <UI|Logic|Data|Security>  Label a card.
//   remove-attachment <cardId> <text>        Remove attachments whose name or link contains <text>.
//   show-card <cardId>                       Print a card's name, list, labels, description, attachment links and comments (oldest first).
//   next-card                                Print the next card an agent may build (UI first, dependencies merged).

import { execFileSync } from 'node:child_process';

import { isReady, figmaLinks, LABELS, blockedBy, dependsOn, pickNext } from './lib/card-ready.mjs';

const { TRELLO_API_KEY: key, TRELLO_TOKEN: token } = process.env;
const BASE = 'https://api.trello.com/1';

const BOARD_NAME = 'because-why-not';
const LISTS = [
  'Backlog',
  'Awaiting Approval',
  'Design Approved',
  'In Development',
  'In Review',
  'Done',
];

if (!key || !token) {
  console.error('Missing TRELLO_API_KEY or TRELLO_TOKEN in .env');
  process.exit(1);
}

async function trello(method, path, params = {}) {
  const url = new URL(`${BASE}${path}`);
  for (const [k, v] of Object.entries({ ...params, key, token })) {
    url.searchParams.set(k, String(v));
  }
  const res = await fetch(url, { method });
  if (!res.ok) {
    // Never print the URL: it contains the key and token.
    throw new Error(`Trello ${method} ${path} failed: ${res.status} ${await res.text()}`);
  }
  return res.json();
}

async function whoami() {
  const me = await trello('GET', '/members/me', { fields: 'username,fullName' });
  console.log(`Signed in as: ${me.username} (${me.fullName})`);
}

async function setupBoard() {
  const boards = await trello('GET', '/members/me/boards', { fields: 'name,url,closed' });
  const existing = boards.find((b) => b.name === BOARD_NAME && !b.closed);
  if (existing) {
    console.error(`A board named "${BOARD_NAME}" already exists: ${existing.url}`);
    process.exit(1);
  }

  const board = await trello('POST', '/boards', {
    name: BOARD_NAME,
    defaultLists: false,
    prefs_permissionLevel: 'public',
  });

  const created = [];
  for (const name of LISTS) {
    const list = await trello('POST', '/lists', { name, idBoard: board.id, pos: 'bottom' });
    created.push({ name: list.name, id: list.id });
  }

  console.log(JSON.stringify({ boardId: board.id, url: board.shortUrl, lists: created }, null, 2));
}

const BOARD_ID = '6b204688b8eedce6774474ff';

async function listIdByName(name) {
  const lists = await trello('GET', `/boards/${BOARD_ID}/lists`, { fields: 'name' });
  const match = lists.find((l) => l.name.toLowerCase() === name.toLowerCase());
  if (!match) {
    throw new Error(`No list named "${name}". Lists: ${lists.map((l) => l.name).join(', ')}`);
  }
  return match.id;
}

// create-card "<List>" "<Card name>" ["<Description>"]
async function createCard([listName, name, desc = '']) {
  if (!listName || !name) throw new Error('Usage: create-card "<List>" "<Card name>" ["<Description>"]');
  const card = await trello('POST', '/cards', {
    idList: await listIdByName(listName),
    name,
    desc,
    pos: 'bottom',
  });
  console.log(`Created "${card.name}" in ${listName}: ${card.shortUrl} (id ${card.id})`);
}

// "Done" means merged to main. A card's branch is feat/ plus its name in kebab-case, so look for a
// merged PR from that branch before letting the card move to Done.
async function requireMergedPr(cardId) {
  const { name } = await trello('GET', `/cards/${cardId}`, { fields: 'name' });
  const branch = `feat/${name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')}`;
  let merged = 0;
  try {
    const out = execFileSync('gh', ['pr', 'list', '--head', branch, '--state', 'merged', '--json', 'number', '-q', 'length'], { encoding: 'utf8' });
    merged = Number(out.trim()) || 0;
  } catch {
    throw new Error('Could not check GitHub for a merged pull request, so the card was not moved to Done.');
  }
  if (!merged) throw new Error(`Not moved to Done: no merged pull request found for branch ${branch}.`);
}

// move-card <cardId> "<List>"
async function moveCard([cardId, listName]) {
  if (!cardId || !listName) throw new Error('Usage: move-card <cardId> "<List>"');
  if (/^done$/i.test(listName.trim())) await requireMergedPr(cardId);
  const card = await trello('PUT', `/cards/${cardId}`, { idList: await listIdByName(listName), pos: 'bottom' });
  console.log(`Moved "${card.name}" to ${listName}`);
}

// comment <cardId> "<Text>"
async function comment([cardId, text]) {
  if (!cardId || !text) throw new Error('Usage: comment <cardId> "<Text>"');
  await trello('POST', `/cards/${cardId}/actions/comments`, { text });
  console.log(`Commented on card ${cardId}`);
}

// rename-card <cardId> "<New name>"
async function renameCard([cardId, name]) {
  if (!cardId || !name) throw new Error('Usage: rename-card <cardId> "<New name>"');
  const card = await trello('PUT', `/cards/${cardId}`, { name });
  console.log(`Renamed to "${card.name}"`);
}

// describe-card <cardId> "<Description>"
async function describeCard([cardId, desc]) {
  if (!cardId || desc === undefined) throw new Error('Usage: describe-card <cardId> "<Description>"');
  const card = await trello('PUT', `/cards/${cardId}`, { desc });
  console.log(`Updated description of "${card.name}"`);
}

// attach-url <cardId> <url> ["<name>"]
async function attachUrl([cardId, url, name]) {
  if (!cardId || !url) throw new Error('Usage: attach-url <cardId> <url> ["<name>"]');
  await trello('POST', `/cards/${cardId}/attachments`, { url, ...(name ? { name } : {}) });
  console.log(`Attached ${name || url} to ${cardId}`);
}

// archive-card <cardId>
async function archiveCard([cardId]) {
  if (!cardId) throw new Error('Usage: archive-card <cardId>');
  const card = await trello('PUT', `/cards/${cardId}`, { closed: 'true' });
  console.log(`Archived "${card.name}"`);
}

// card-status <cardId>  (name, list, labels, Figma links; exits 1 if not ready to build)
async function cardStatus([cardId]) {
  if (!cardId) throw new Error('Usage: card-status <cardId>');
  const card = await trello('GET', `/cards/${cardId}`, { fields: 'name,desc,shortUrl,labels', list: 'true', attachments: 'true' });
  const base = isReady(card);
  const blocked = base.ready ? blockedBy(card, await openCards()) : [];
  const ready = base.ready && blocked.length === 0;
  const reason = base.ready ? (blocked.length ? `blocked: ${blocked.join('; ')}` : 'ok') : base.reason;
  console.log(JSON.stringify({
    name: card.name,
    list: card.list?.name,
    labels: (card.labels || []).map((l) => l.name),
    url: card.shortUrl,
    figma: figmaLinks(card),
    dependsOn: dependsOn(card),
    ready,
    reason,
  }, null, 2));
  process.exit(ready ? 0 : 1);
}

// remove-attachment <cardId> <text>
async function removeAttachment([cardId, text]) {
  if (!cardId || !text) throw new Error('Usage: remove-attachment <cardId> <text>');
  const atts = await trello('GET', `/cards/${cardId}/attachments`, { fields: 'name,url' });
  const hits = atts.filter((a) => `${a.name} ${a.url}`.includes(text));
  for (const a of hits) await trello('DELETE', `/cards/${cardId}/attachments/${a.id}`);
  console.log(`Removed ${hits.length} attachment(s) matching "${text}"`);
}

// show-card <cardId>
async function showCard([cardId]) {
  if (!cardId) throw new Error('Usage: show-card <cardId>');
  const card = await trello('GET', `/cards/${cardId}`, { fields: 'name,desc,shortUrl,labels', list: 'true', attachments: 'true' });
  const actions = await trello('GET', `/cards/${cardId}/actions`, { filter: 'commentCard', limit: 1000 });
  const comments = actions
    .map((a) => ({ date: a.date, by: a.memberCreator?.username, text: a.data?.text }))
    .sort((a, b) => a.date.localeCompare(b.date)); // oldest first, so the newest word comes last
  console.log(JSON.stringify({
    name: card.name,
    list: card.list?.name,
    labels: (card.labels || []).map((l) => l.name),
    url: card.shortUrl,
    desc: card.desc,
    attachments: (card.attachments || []).map((a) => ({ name: a.name, url: a.url })),
    comments,
  }, null, 2));
}

// create-labels  (creates the UI / Logic / Data / Security labels if missing)
async function createLabels() {
  const existing = await trello('GET', `/boards/${BOARD_ID}/labels`, { fields: 'name', limit: 1000 });
  const colors = { UI: 'purple', Logic: 'blue', Data: 'green', Security: 'red' };
  for (const name of LABELS) {
    if (existing.some((l) => l.name === name)) {
      console.log(`Label "${name}" already exists`);
      continue;
    }
    await trello('POST', '/labels', { name, color: colors[name], idBoard: BOARD_ID });
    console.log(`Created label "${name}"`);
  }
}

// label-card <cardId> <UI|Logic|Data|Security>
async function labelCard([cardId, labelName]) {
  if (!cardId || !LABELS.includes(labelName)) throw new Error(`Usage: label-card <cardId> <${LABELS.join('|')}>`);
  const labels = await trello('GET', `/boards/${BOARD_ID}/labels`, { fields: 'name', limit: 1000 });
  const label = labels.find((l) => l.name === labelName);
  if (!label) throw new Error(`Label "${labelName}" not found. Run create-labels first.`);
  await trello('POST', `/cards/${cardId}/idLabels`, { value: label.id });
  console.log(`Labeled ${cardId} as ${labelName}`);
}

// Every open card with its list name attached. (The board's cards endpoint does not expand the list,
// so we ask for the lists with their cards instead.)
async function openCards() {
  const lists = await trello('GET', `/boards/${BOARD_ID}/lists`, {
    cards: 'open',
    card_fields: 'name,desc,pos,shortUrl,labels',
    card_attachments: 'true',
  });
  return lists.flatMap((l) => l.cards.map((c) => ({ ...c, list: { name: l.name } })));
}

// next-card  (the next card an agent may build; exits 1 if there is none)
async function nextCard() {
  const result = pickNext(await openCards());
  if (!result.next) {
    console.log(JSON.stringify({
      next: null,
      inDevelopment: result.inDevelopment || null,
      reason: result.reason,
      skipped: result.skipped || [],
    }, null, 2));
    process.exit(1);
  }
  const c = result.next;
  console.log(JSON.stringify({
    next: { id: c.id, name: c.name, labels: c.labels.map((l) => l.name), url: c.shortUrl },
    skipped: result.skipped,
  }, null, 2));
}

// cards  (lists every open card grouped by list)
async function cards() {
  const lists = await trello('GET', `/boards/${BOARD_ID}/lists`, { cards: 'open', card_fields: 'name,shortUrl' });
  for (const list of lists) {
    console.log(`\n${list.name}`);
    for (const c of list.cards) console.log(`  - ${c.name} (${c.id}) ${c.shortUrl}`);
  }
}

const commands = {
  whoami,
  'setup-board': setupBoard,
  'create-card': createCard,
  'move-card': moveCard,
  comment,
  'rename-card': renameCard,
  'describe-card': describeCard,
  'attach-url': attachUrl,
  'archive-card': archiveCard,
  'card-status': cardStatus,
  'create-labels': createLabels,
  'label-card': labelCard,
  'next-card': nextCard,
  'show-card': showCard,
  'remove-attachment': removeAttachment,
  cards,
};
const run = commands[process.argv[2]];
if (!run) {
  console.error(`Usage: node --env-file=.env scripts/trello.mjs <${Object.keys(commands).join('|')}> [args]`);
  process.exit(1);
}
run(process.argv.slice(3)).catch((err) => {
  console.error(err.message);
  process.exit(1);
});
