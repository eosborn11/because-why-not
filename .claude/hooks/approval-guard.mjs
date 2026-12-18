#!/usr/bin/env node
// PreToolUse (Bash): what agents may not do. One job: no self-approval of designs, no skipping the checks.
//  - merging a PR except `gh pr merge --squash` without --admin (the ruleset on main still needs the checks to pass)
//  - pushing to main, or force-pushing         (branches only; /finish-card pushes the card's branch)
//  - moving a card to Design Approved          (only Erica approves designs; agents may move cards to Done after merging)
import { execFileSync, execSync } from 'node:child_process';
import { ROOT, readInput, block } from './lib.mjs';

// Files that define the rules and the checks. Agents never auto-merge a PR that touches them.
const PROTECTED = /^(\.github\/|\.claude\/|\.githooks\/|scripts\/|CLAUDE\.md$)/;

// Files in the PR being merged. APPROVAL_GUARD_FILES lets the tests run without GitHub.
function changedFiles(segment) {
  if (process.env.APPROVAL_GUARD_FILES !== undefined) return process.env.APPROVAL_GUARD_FILES.split('\n').filter(Boolean);
  const afterMerge = segment.split(/\bmerge\b/)[1] || '';
  const target = afterMerge.split(/\s+/).find((t) => t && !t.startsWith('-'));
  const args = ['pr', 'view', ...(target ? [target] : []), '--json', 'files', '-q', '.files[].path'];
  return execFileSync('gh', args, { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
}

const input = readInput();
if (input.tool_name !== 'Bash') process.exit(0);
// Commit messages and PR text are prose, not commands.
const cmd = (input.tool_input?.command || '').replace(/(-m|--message|-b|--body|-t|--title)\s+("[^"]*"|'[^']*')/g, '$1 ""');

for (const seg of cmd.split(/&&|\|\||;|\n/)) {
  const s = seg.trim();

  // Best-effort text matching, like the other hooks. The real control is the ruleset on main.
  if (/\bgh\s+alias\b/.test(s)) {
    block('Blocked: no gh aliases. They hide merge commands from the guard.');
  }
  if (/\bgh\b[^|]*\bapi\b/.test(s) && /(graphql|\/merge\b|mergePullRequest|enablePullRequestAutoMerge)/.test(s)) {
    block('Blocked: merge with `gh pr merge <number> --squash`, not the API.');
  }
  if (/\bgh\b[^|]*\bpr\s+merge\b/.test(s)) {
    if (/--admin(?!=false)(?![\w-])/.test(s)) {
      block('Blocked: no --admin merges. Wait for the required checks to pass, then merge normally.');
    }
    if (!/--squash\b/.test(s)) {
      block('Blocked: this repo squash-merges every PR. Use `gh pr merge <number> --squash`.');
    }
    // A PR cannot approve changes to the rules that judge it: guard files are merged by Erica.
    let files;
    try {
      files = changedFiles(s);
    } catch {
      block('Blocked: could not read which files this PR changes, so it is not merged automatically. Ask Erica to merge it.');
    }
    const touched = files.filter((f) => PROTECTED.test(f));
    if (touched.length) {
      block(`Blocked: this PR changes guard files (${touched.slice(0, 3).join(', ')}). Erica merges those herself.`);
    }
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

  if (/trello\.mjs\s+move-card\b/.test(s) && /Design\s*Approved/i.test(s)) {
    block('Blocked: only Erica moves cards to Design Approved (design sign-off).');
  }
}
process.exit(0);
