---
description: Wrap up the current card (checks, review, Trello update)
---
Finish the current card (id in `.claude/current-card`).

1. Run `npm run typecheck` and fix failures.
2. Run the `code-reviewer` and `security-reviewer` agents in parallel on the diff. Fix "Must fix" and Critical/High items; list the rest for Erica.
3. If a test runner exists, run the `test-writer` agent; otherwise remind Erica that tests need her approval of a runner.
4. Commit in small steps on the card's branch using the allowed prefixes (`Feat: <screen name from the Build card, without the · Build suffix>` for the screen work).
5. Push the branch and open a PR into `main` (use the `pr-description` skill for the description: what, why, how to test). Never push to `main`.
6. Move the card to In Review and comment what was decided and why, using the `card-keeper` agent.
7. Delete `.claude/current-card`.
8. Summarize for Erica with the PR link.
