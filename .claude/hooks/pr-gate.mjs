#!/usr/bin/env node
// PreToolUse (Bash): no pull request until the checks have passed on exactly this code.
// One job: `gh pr create` needs .claude/review-passed, written by scripts/mark-reviewed.mjs
// (clean tree + typecheck) and matching the current commit's tree. Any later commit invalidates it.
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readInput, block } from './lib.mjs';

const input = readInput();
if (input.tool_name !== 'Bash') process.exit(0);
const cmd = (input.tool_input?.command || '').replace(/(-m|--message|-b|--body|-t|--title)\s+("[^"]*"|'[^']*')/g, '$1 ""');
if (!/\bgh\s+pr\s+create\b/.test(cmd)) process.exit(0);

const marker = join(ROOT, '.claude', 'review-passed');
let tree = '';
try {
  tree = execSync('git rev-parse HEAD^{tree}', { cwd: ROOT, encoding: 'utf8' }).trim();
} catch {
  block('Blocked: cannot read the git state, so the PR gate cannot verify the checks.');
}
if (!existsSync(marker) || readFileSync(marker, 'utf8').trim() !== tree) {
  block(
    'Blocked: no passing check for this exact code. Run the /finish-card steps: ' +
      'typecheck, code-reviewer and security-reviewer, fix findings, commit, then ' +
      '`node scripts/mark-reviewed.mjs`. Then open the PR.',
  );
}
process.exit(0);
