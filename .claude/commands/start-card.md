---
description: Start work on a Trello card (checks it is design-approved, then unlocks coding)
argument-hint: <cardId>
---
Start work on Trello card $ARGUMENTS.

1. Run `node --env-file=.env scripts/trello.mjs card-status $ARGUMENTS`.
2. If it exits non-zero, explain why (wrong list, or a UI or unlabeled card with no Figma link), do not write any code, and remind Erica what she needs to do. Stop.
3. If it passes, write the card id into `.claude/current-card` (this unlocks the design-gate hook), move the card to In Development with `move-card`, create the card's branch (`git switch -c feat/<card-name-kebab>`, screen name from the card title, without the · Build suffix), and plan it: run the `figma-planner` agent for UI cards, or the `schema-designer` agent for Data cards (Logic cards get a short plan from you). Never add or change card labels yourself; labels are Erica's call.
4. Show Erica the plan and wait for her go-ahead before building. Ask before anything that adds a dependency, changes the database schema, or touches several screens.
