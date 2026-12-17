#!/usr/bin/env node
// PreToolUse (Bash): things only Erica does. One job: no self-approval.
//  - merging a PR                              (Erica merges; "Done" means merged)
//  - pushing to main, or force-pushing         (branches only; /finish-card pushes the card's branch)
//  - moving a card to Design Approved or Done  (Erica approves designs; merging moves cards to Done)
import { execSync } from 'node:child_process';
import { ROOT, readInput, block } from './lib.mjs';

const input = readInput();
if (input.tool_name !== 'Bash') process.exit(0);
// Commit messages and PR text are prose, not commands.
const cmd = (input.tool_input?.command || '').replace(/(-m|--message|-b|--body|-t|--title)\s+("[^"]*"|'[^']*')/g, '$1 ""');

for (const seg of cmd.split(/&&|\|\||;|\n/)) {
  const s = seg.trim();

  if (/\bgh\s+pr\s+merge\b/.test(s) || /\bgh\s+api\b[^|]*\/merge\b/.test(s)) {
    block('Blocked: only Erica merges pull requests. Leave the PR open and move the card to In Review.');
  }

  const push = s.match(/\bgit\s+push\b(.*)$/);
  if (push) {
    const args = push[1];
    if (/(^|\s)(-f|--force|--force-with-lease)\b/.test(args) || /\s\+\S/.test(args)) {
      block('Blocked: no force pushes. Make a new commit instead.');
    }
    const refs = args.split(/\s+/).filter((a) => a && !a.startsWith('-'));
    const targetsMain = refs.some((r) => /(^|:)(main|master)$/.test(r));
    let onMain = false;
    if (refs.length <= 1) {
      try {
        onMain = /^(main|master)$/.test(execSync('git rev-parse --abbrev-ref HEAD', { cwd: ROOT, encoding: 'utf8' }).trim());
      } catch {
        /* not a repo: nothing to protect */
      }
    }
    if (targetsMain || onMain) {
      block('Blocked: ask Erica before anything is pushed to main. Card work goes on its own branch.');
    }
  }

  if (/trello\.mjs\s+move-card\b/.test(s) && /["']?(Design Approved|Done)["']?\s*$/i.test(s)) {
    block('Blocked: only Erica moves cards to Design Approved (design sign-off) or Done (merged to main).');
  }
}
process.exit(0);
