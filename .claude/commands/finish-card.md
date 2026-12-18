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
8. Delete `.claude/current-card`, `.claude/current-card-scope` and `.claude/review-passed`.
9. Summarize for Erica with the PR link.
