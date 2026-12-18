---
description: Wrap up the current card (checks, review, PR, Trello update)
---
Finish the current card (its id is in `.claude/current-card`). Do the steps in this order.

1. Run `npm run typecheck` and fix failures.
2. Run the `code-reviewer` and `security-reviewer` agents in parallel. Tell each one the card id so it can read the card. For a UI card, `code-reviewer` must report, for every Figma frame the card links, whether the code matches it (default, empty, loading, error, validation as shown). Fix every "Must fix", Critical and High finding. Keep the rest as a list for step 6 and 7.
3. If a test runner exists, run the `test-writer` agent. If not, the PR and card comment say "tests were not run: no test runner is approved yet".
4. Commit in small steps on the card's branch, one line each, `Prefix: message`, under 72 characters, with the `Co-Authored-By` trailer. The card's main commit is `Feat: <card name>` (for example `Feat: Home: hero, header and list`). Other commits describe the step (`Fix: ...`, `Refactor: ...`, `Style: ...`).
5. Run `node scripts/mark-reviewed.mjs`. It checks that the tree is clean and typecheck passes, then records that exact code as checked. The `pr-gate` hook blocks `gh pr create` without it. Any commit after this step needs it re-run.
6. Push the branch (never `main`) and open the PR into `main` with `gh pr create --base main`. Use the `pr-description` skill: what, why, how to test. Also list: reviewer findings you left open, Figma differences you could not verify (you cannot run the app on a device), and what Erica should check on iOS and Android.
7. Use `card-keeper` to move the card to In Review and comment, in plain language: what was built, what was decided and why, what was left open, and how to test it.
8. Wait for the PR checks: `gh pr checks <number> --watch --fail-fast`. All of them must pass (typecheck, audit, hook-tests, CodeQL); if the command exits with an error, do not go on to step 9. Never merge while a Must fix, Critical or High reviewer finding is open, or while code scanning reports any alert. If one check fails, read why, fix it on the branch, commit, run `node scripts/mark-reviewed.mjs` again, push, and wait again. If you cannot fix it, or CodeQL reports a real security problem you cannot resolve, stop: comment on the card what failed and why, leave it In Review, and tell Erica.
9. Merge it yourself once everything is green: `gh pr merge <number> --squash --delete-branch`. The one exception: a PR that changes `.github/`, `.claude/`, `.githooks/`, `scripts/` or `CLAUDE.md` (the rules and the checks) is merged by Erica; the `approval-guard` hook blocks it. Leave those In Review and tell her. Never use `--admin` and never skip a failing check (the `approval-guard` hook blocks both). Then `git switch main` and `git pull --ff-only` so the next card starts from the merged code.
10. Confirm it is merged (`gh pr view <number> --json state`). Only then use `card-keeper` to move the card to Done and comment "Merged: <PR link>". That unlocks the cards that depend on it.
11. Delete `.claude/current-card`, `.claude/current-card-scope` and `.claude/review-passed`.
12. Summarize for Erica with the PR link: what was merged, what you left open or could not verify, and what she should look at on iOS and Android (she checks on a device after the merge; anything wrong becomes a comment or a new card).
