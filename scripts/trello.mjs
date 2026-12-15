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
//   archive-card <cardId>                    Archive a card.
//   card-status <cardId>                     Show list and Figma links; exits 1 if not ready to build.

const { TRELLO_API_KEY: key, TRELLO_TOKEN: token } = process.env;
const BASE = 'https://api.trello.com/1';

const BOARD_NAME = 'because-why-not';
const LISTS = [
  'Backlog',
  'In Design',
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

// move-card <cardId> "<List>"
async function moveCard([cardId, listName]) {
  if (!cardId || !listName) throw new Error('Usage: move-card <cardId> "<List>"');
  const card = await trello('PUT', `/cards/${cardId}`, { idList: await listIdByName(listName), pos: 'bottom' });
  console.log(`Moved "${card.name}" to ${listName}`);
}

// comment <cardId> "<Text>"
async function comment([cardId, text]) {
  if (!cardId || !text) throw new Error('Usage: comment <cardId> "<Text>"');
  await trello('POST', `/cards/${cardId}/actions/comments`, { text });
  console.log(`Commented on card ${cardId}`);
}

// archive-card <cardId>
async function archiveCard([cardId]) {
  if (!cardId) throw new Error('Usage: archive-card <cardId>');
  const card = await trello('PUT', `/cards/${cardId}`, { closed: 'true' });
  console.log(`Archived "${card.name}"`);
}

// card-status <cardId>  (name, list, Figma links; exits 1 if not ready to build)
async function cardStatus([cardId]) {
  if (!cardId) throw new Error('Usage: card-status <cardId>');
  const card = await trello('GET', `/cards/${cardId}`, { fields: 'name,desc,shortUrl', list: 'true', attachments: 'true' });
  const text = `${card.desc || ''} ${(card.attachments || []).map((a) => a.url).join(' ')}`;
  const figma = text.match(/https:\/\/www\.figma\.com\/[^\s)]+/g) || [];
  console.log(JSON.stringify({ name: card.name, list: card.list?.name, url: card.shortUrl, figma }, null, 2));
  const ready = ['Design Approved', 'In Development', 'In Review'].includes(card.list?.name) && figma.length > 0;
  process.exit(ready ? 0 : 1);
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
  'archive-card': archiveCard,
  'card-status': cardStatus,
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
