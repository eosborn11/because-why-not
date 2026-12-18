// Checks the Claude Code hooks and the card-picking rules with fake tool calls. No network, nothing real is touched.
// Run: node scripts/test-hooks.mjs
import { spawnSync } from 'node:child_process';
import { writeFileSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { dependsOn, blockedBy, pickNext } from './lib/card-ready.mjs';

const ROOT = process.cwd();
const env = { ...process.env, CLAUDE_PROJECT_DIR: ROOT };
const scopeFile = join(ROOT, '.claude', 'current-card-scope');
const markerFile = join(ROOT, '.claude', 'review-passed');
const saved = { scope: existsSync(scopeFile) && readFileSync(scopeFile, 'utf8'), marker: existsSync(markerFile) && readFileSync(markerFile, 'utf8') };

let failed = 0;
const check = (name, ok, extra = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${ok ? '' : ` ${extra}`}`);
};
const hook = (name, input, extraEnv = {}) => {
  const r = spawnSync('node', [join(ROOT, '.claude', 'hooks', `${name}.mjs`)], { input: JSON.stringify(input), env: { ...env, ...extraEnv }, encoding: 'utf8' });
  return r.status;
};
const bash = (command) => ({ tool_name: 'Bash', tool_input: { command } });
const file = (tool, path) => ({ tool_name: tool, tool_input: { file_path: join(ROOT, path) } });
const scope = (labels) => writeFileSync(scopeFile, JSON.stringify({ labels }));

// approval-guard: only Erica approves designs; nobody pushes to main; merges must be plain squash merges
const g = 'approval-guard';
const appFiles = { APPROVAL_GUARD_FILES: 'src/screens/home/index.tsx\nsrc/components/Button/index.tsx' };
check('squash merge allowed', hook(g, bash('gh pr merge 5 --squash --delete-branch'), appFiles) === 0);
check('merge without squash blocked', hook(g, bash('gh pr merge 5 --merge'), appFiles) === 2);
check('admin merge blocked', hook(g, bash('gh pr merge 5 --squash --admin'), appFiles) === 2);
check('admin spelled with a global flag first blocked', hook(g, bash('gh --repo o/r pr merge 5 --squash --admin'), appFiles) === 2);
check('merge through the API blocked', hook(g, bash('gh api -X PUT repos/o/r/pulls/5/merge'), appFiles) === 2);
check('graphql merge blocked', hook(g, bash('gh api graphql -f query=mutation{mergePullRequest(input:{})}'), appFiles) === 2);
check('gh alias blocked', hook(g, bash("gh alias set m 'pr merge'"), appFiles) === 2);
check('PR touching the workflow blocked', hook(g, bash('gh pr merge 5 --squash'), { APPROVAL_GUARD_FILES: 'src/a.ts\n.github/workflows/checks.yml' }) === 2);
check('PR touching a hook blocked', hook(g, bash('gh pr merge 5 --squash'), { APPROVAL_GUARD_FILES: '.claude/hooks/approval-guard.mjs' }) === 2);
check('PR touching CLAUDE.md blocked', hook(g, bash('gh pr merge 5 --squash'), { APPROVAL_GUARD_FILES: 'CLAUDE.md' }) === 2);
check('PR touching scripts blocked', hook(g, bash('gh pr merge 5 --squash'), { APPROVAL_GUARD_FILES: 'scripts/trello.mjs' }) === 2);
check('Design Approved with extra args blocked', hook(g, bash('node --env-file=.env scripts/trello.mjs move-card abc "Design Approved" --x')) === 2);
check('push to main blocked', hook(g, bash('git push origin main')) === 2);
check('force push blocked', hook(g, bash('git push --force origin feat/home')) === 2);
check('+refspec push blocked', hook(g, bash('git push origin +feat/home')) === 2);
check('branch push allowed', hook(g, bash('git push -u origin feat/home')) === 0);
check('move to Done allowed', hook(g, bash('node --env-file=.env scripts/trello.mjs move-card abc "Done"')) === 0);
check('move to Design Approved blocked', hook(g, bash('node --env-file=.env scripts/trello.mjs move-card abc "Design Approved"')) === 2);
check('move to In Review allowed', hook(g, bash('node --env-file=.env scripts/trello.mjs move-card abc "In Review"')) === 0);
check('commit message text ignored', hook(g, bash('git commit -m "Docs: never run gh pr merge"')) === 0);

// scope-guard: each card stays in its lane
const s = 'scope-guard';
scope(['UI']);
check('UI may edit components', hook(s, file('Edit', 'src/components/Button/index.tsx')) === 0);
check('UI may not edit store', hook(s, file('Write', 'src/store/items.ts')) === 2);
check('UI may not write migrations', hook(s, file('Write', 'supabase/migrations/1.sql')) === 2);
scope(['Logic']);
check('Logic may edit store', hook(s, file('Write', 'src/store/items.ts')) === 0);
check('Logic may wire screens', hook(s, file('Edit', 'src/screens/home/index.tsx')) === 0);
check('Logic may not edit components', hook(s, file('Edit', 'src/components/Button/index.tsx')) === 2);
check('Logic may not edit tokens', hook(s, file('Edit', 'src/constants/colors.ts')) === 2);
scope(['Data']);
check('Data may write migrations', hook(s, file('Write', 'supabase/migrations/1.sql')) === 0);
check('Data may not edit screens', hook(s, file('Edit', 'src/screens/home/index.tsx')) === 2);
scope([]);
check('unlabeled counts as UI', hook(s, file('Write', 'src/store/a.ts')) === 2);
check('files outside the app are ignored', hook(s, file('Edit', 'README.md')) === 0);
check('supabase db push blocked', hook(s, bash('npx supabase db push')) === 2);
check('psql blocked', hook(s, bash('psql "$DATABASE_URL"')) === 2);
check('ordinary shell allowed', hook(s, bash('npm run typecheck')) === 0);
rmSync(scopeFile, { force: true });
check('no scope file means no lane', hook(s, file('Write', 'src/store/a.ts')) === 0);

// pr-gate: no PR without a passing check on this exact code
const p = 'pr-gate';
rmSync(markerFile, { force: true });
check('PR without marker blocked', hook(p, bash('gh pr create --title x')) === 2);
const tree = spawnSync('git', ['rev-parse', 'HEAD^{tree}'], { encoding: 'utf8' }).stdout.trim();
writeFileSync(markerFile, `${tree}\n`);
check('PR with matching marker allowed', hook(p, bash('gh pr create --title x')) === 0);
writeFileSync(markerFile, 'stale\n');
check('PR with stale marker blocked', hook(p, bash('gh pr create')) === 2);
check('other gh commands allowed', hook(p, bash('gh pr view 3')) === 0);

// card-ready: dependencies and ordering
const card = (name, list, labels, desc, pos) => ({ name, list: { name: list }, labels: labels.map((n) => ({ name: n })), desc, pos, attachments: [] });
const FIGMA = 'https://www.figma.com/design/x?node-id=1';
const board = [
  card('Foundation', 'Done', ['UI'], `Depends on: none ${FIGMA}`, 1),
  card('Sign up', 'Design Approved', ['UI'], `Depends on: Foundation ${FIGMA}`, 3),
  card('Home: hero, header and list', 'Design Approved', ['UI'], `Depends on: Foundation; Sign up\n${FIGMA}`, 4),
  card('Items store', 'Design Approved', ['Logic'], 'Depends on: Foundation', 2),
  card('Add item', 'Design Approved', ['UI'], `Depends on: Home: hero, header and list ${FIGMA}`, 5),
  card('Unlisted', 'Design Approved', ['UI'], `no dependency line ${FIGMA}`, 0),
];
check('dependsOn parses names', JSON.stringify(dependsOn(board[2])) === '["Foundation","Sign up"]');
check('dependsOn none is empty', dependsOn(board[0]).length === 0);
check('missing line blocks', blockedBy(board[5], board).length === 1);
check('unmerged dependency blocks', blockedBy(board[2], board).length === 1);
const first = pickNext(board).next;
check('UI card picked before Logic card', first?.name === 'Sign up', first?.name);
board[1].list.name = 'Done';
check('next unlocks once dependency is Done', pickNext(board).next?.name === 'Home: hero, header and list');
board[2].list.name = 'In Development';
check('only one card at a time', pickNext(board).next === null);
check('in-progress card is reported for resuming', pickNext(board).inDevelopment?.name === 'Home: hero, header and list');

// put the user's own files back
if (saved.scope) writeFileSync(scopeFile, saved.scope);
else rmSync(scopeFile, { force: true });
if (saved.marker) writeFileSync(markerFile, saved.marker);
else rmSync(markerFile, { force: true });

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
