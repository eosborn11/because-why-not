---
description: Pick up the next ready card, or resume a stopped one, build it, and open its PR (one card per run)
---
Take one card all the way to a PR without Erica. She approves designs before and merges after. Everything else is yours.

1. Run `node --env-file=.env scripts/trello.mjs next-card`.
   - **A card is picked** (exit 0): go to step 2 with that card.
   - **No card, but the output has `inDevelopment`**: that card was started earlier and stopped. Run `show-card` on it and read the comments, oldest to newest. If a comment answers what it was waiting for, resume it with `/start-card <its id>` (it skips setup that is already done), then continue to step 3. If nothing has been answered, tell Erica in one or two plain sentences what the card is still waiting for, and stop.
   - **No card and no `inDevelopment`**: tell Erica why in one or two plain sentences (nothing in Design Approved, or every ready card is blocked and by what). Stop. Never pick a card yourself.
2. Follow `/start-card` for the card id. It reads the description and comments, sets up the branch and lane, plans, and lists the only reasons to stop and ask.
3. Build the card.
4. Run `/finish-card`.
5. Stop after the PR is open. One card per run. Report: the card, the PR link, and anything you left for Erica (open reviewer findings, anything you could not verify).

Order is decided by `next-card`: UI cards first, then Logic and Data, and only cards whose "Depends on" cards are Done (merged to `main`). Never move a card to Design Approved or Done, and never merge. The `approval-guard` hook blocks both.
