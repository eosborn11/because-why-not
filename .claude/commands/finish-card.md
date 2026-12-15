---
description: Wrap up the current card (checks, review, Trello update)
---
Finish the current card (id in `.claude/current-card`).

1. Run `npm run typecheck` and fix failures.
2. Run the `code-reviewer` and `security-reviewer` agents in parallel on the diff. Fix "Must fix" and Critical/High items; list the rest for Erica.
3. If a test runner exists, run the `test-writer` agent; otherwise remind Erica that tests need her approval of a runner.
4. Commit in small steps using the allowed prefixes (`Feat: <card name>` for the screen work).
5. Move the card to In Review and comment what was decided and why, using the `card-keeper` agent.
6. Delete `.claude/current-card`.
7. Summarize for Erica and offer to draft the PR description.
