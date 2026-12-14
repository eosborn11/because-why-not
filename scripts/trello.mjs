// Small Trello helper (no dependencies). Reads TRELLO_API_KEY and TRELLO_TOKEN from .env.
// Run with: node --env-file=.env scripts/trello.mjs <command>
//
// Commands:
//   whoami         Show which Trello account the key/token belong to.
//   setup-board    Create the public "because-why-not" board with the workflow lists.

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

const commands = { whoami, 'setup-board': setupBoard };
const run = commands[process.argv[2]];
if (!run) {
  console.error(`Usage: node --env-file=.env scripts/trello.mjs <${Object.keys(commands).join('|')}>`);
  process.exit(1);
}
run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
