// Run by /finish-card after the reviewers' Must fix / Critical / High items are fixed and committed.
// It does the part a script can check (clean tree, typecheck passes), then records the exact
// code that passed in .claude/review-passed so pr-gate lets `gh pr create` through.
// It cannot prove the reviewers ran. That part is the command's job and the PR description's.
import { execSync, spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const run = (c) => execSync(c, { encoding: 'utf8' }).trim();
// .idea/ is editor state, not part of the work.
if (run('git status --porcelain -- . ":(exclude).idea"')) {
  console.error('Uncommitted changes. Commit everything first, so the PR matches what was checked.');
  process.exit(1);
}
const branch = run('git rev-parse --abbrev-ref HEAD');
if (/^(main|master)$/.test(branch)) {
  console.error('On main. Card work belongs on its own branch.');
  process.exit(1);
}
const tc = spawnSync('npm', ['run', 'typecheck', '--silent'], { encoding: 'utf8' });
if (tc.status !== 0) {
  console.error(`${tc.stdout}${tc.stderr}`.trim().split('\n').slice(-30).join('\n'));
  console.error('Typecheck failed. Fix it before marking reviewed.');
  process.exit(1);
}
writeFileSync('.claude/review-passed', `${run('git rev-parse HEAD^{tree}')}\n`);
console.log(`Marked reviewed: ${branch} at ${run('git rev-parse --short HEAD')}`);
