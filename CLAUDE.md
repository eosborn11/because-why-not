# Project

- App name: Because, Why Not?
- Developer: Erica (sole developer)
- Description: Bucket list app for places, attractions, events, and experiences.
- Project path: `/Users/ericaosborn/Desktop/code/because-why-not`

# About Erica

- Sole developer on this project
- Experienced React Native engineer
- New to Figma as a designer (has only consumed Figma specs as
  a developer before, never designed)
- Learning Zustand and Supabase for the first time on this project
- Learning AI-assisted workflows as an explicit goal of this project
- When Erica is unfamiliar with something, explain it clearly
  and guide her through it rather than just doing it silently

# Project Independence

- This app is a fully personal project. Erica's employer is never a factor in its design or content.
- Do not use or reference anything about her employer in code, copy, colors, fonts, sample data, Trello cards, commits, or the README.
- Company tools (such as Figma) may be used as tools only. Nothing company-specific goes into the app, the public repo, or the public Trello board.

# About The App

- Name: Because, Why Not?
- The name reflects the spirit of a bucket list -
  the answer to every bucket list item
- Core categories:
  - Places
  - Attractions
  - Events
  - Experiences
- Target users: people who want to track, plan and complete
  bucket list items

# AI Workflow Philosophy

- This project uses multiple AI tools together:
  - Claude (VS Code) → primary coding and architecture agent
  - ChatGPT → supplementary research and planning
  - Figma AI → design generation
  - Trello REST script (`scripts/trello.mjs`) → project management
  - GitHub (`gh` CLI and SSH) → version control
  - Figma MCP → reading design specs for development
- Never make Erica the middleman for information AI already has
- Keep context within the same session when possible
- If something can be done by an MCP or script, do it that way
- AI handles all manual/repetitive work
- Erica handles decisions, approvals and creative direction

# Learning Goals

- Erica is using this project to learn:
  - Supabase (backend, auth, database)
  - Zustand (state management)
  - Figma (design)
  - AI agent workflows
  - MCP integrations
- When introducing these technologies, briefly explain
  what you are doing and why
- Do not overwhelm with explanation, keep it concise
  and relevant to the current task
- Build Erica's understanding progressively as the
  project grows

# Design Workflow

- Erica is learning Figma - be supportive and guide her when needed
- Figma AI generates the initial designs
- Erica reviews and approves all designs before any code is written
- Claude reads Figma specs directly via Figma MCP before coding
- UI work (cards labeled UI, or with no label): a Figma spec link
  must exist on the Trello card before development can start
- Cards labeled Logic or Data (no screen) do not need a Figma link,
  but still need Design Approved
- If a UI card has no Figma spec linked, do not start coding,
  remind Erica to add it

# Stack

- Expo and React Native with Expo Router
- TypeScript
- NativeWind and Tailwind CSS
- Zustand for state management
- Supabase for backend, authentication, and database

# MCPs Available

- Figma: MCP connector for design files and specifications. It is signed in with Erica's work login, which is fine as a tool only; nothing company-specific goes in the app.
- Trello: not an MCP. Feature cards, approvals, and workflow go through the REST API script (see Trello Configuration).
- GitHub: not an MCP. The `gh` CLI and SSH, using Erica's personal account.
- Planned, not set up yet (each needs Erica's approval first): a Supabase MCP (dev project only, read-only where possible) and a docs-lookup MCP for Expo, Supabase, and NativeWind.

# Trello Configuration

- Board URL: https://trello.com/b/i5T7YsMA (public)
- Board ID: `6b204688b8eedce6774474ff`
- Workspace ID: `6939e7716ee0d8f83358586c`
- Lists:
  - Backlog: `6b20468880f13a5dcee73b9f`
  - In Design: `6b2046884dcebf9bf1fd8900`
  - Awaiting Approval: `6b20468883f9087f9252f0ba`
  - Design Approved: `6b2046896a11ca5911507e01`
  - In Development: `6b2046893345dfb362c855e9`
  - In Review: `6b2046894ee8eb6b78986096`
  - Done: `6b2046898c9b40537f1a1b7a`

Trello is accessed through Trello's REST API with `scripts/trello.mjs` (no Atlassian MCP). Credentials `TRELLO_API_KEY` and `TRELLO_TOKEN` live in the gitignored `.env`. Run with `node --env-file=.env scripts/trello.mjs <command>`. The board is public, so keep card text free of anything private.

Card labels decide what a card needs before building: `UI` (Design Approved plus a Figma link), `Logic` and `Data` (Design Approved only; `Data` also needs an approved schema proposal before any schema change). A card with no label is treated as `UI`. Label cards when creating them; never change a label on a card that is past Awaiting Approval.

# Folder Structure

```text
app/
  _layout.tsx                # Expo Router root layout
  index.tsx                  # root redirect
  (screens)/
    [screen-name]/
      index.tsx              # default export (screen)
screens/
  [screen-name]/
    [screen].functions.ts    # named exports
    [screen].styles.ts       # styles
components/
  [ComponentName]/
    index.tsx
    [component].functions.ts
    [component].styles.ts
hooks/                       # custom React hooks
utils/                       # shared reusable functions
store/                       # Zustand stores
lib/                         # Supabase client and config
```

Erica approved placing screen functions and styles in `screens/` instead of beside routes in `app/`: Expo Router treats non-route files under `app/` as routes. The home route is a scaffolding placeholder, not an approved product design.

# Code Conventions

- Screens and components: default exports.
- Functions and utils: named exports.
- Styles: always in their own `.styles.ts` file.
- Custom hooks: always in `/hooks`.
- Shared logic: always in `utils` to prevent repetition.

## Commits and PRs

- Commit messages are one line: `Prefix: short imperative message`. No body. The one exception is the `Co-Authored-By` trailer on commits Claude makes.
- Allowed prefixes (required, enforced by `.githooks/commit-msg`):
  - `Feat:` new feature or screen work (message is the Trello card name without its `Design:` or `Build:` prefix, for example `Feat: Home`; design cards produce no code commits)
  - `Fix:` bug fixes
  - `Style:` look and feel only (NativeWind classes, spacing, colors)
  - `Refactor:` reorganizing code without changing behavior
  - `Setup:` project setup, config, dependencies, tooling
  - `Docs:` CLAUDE.md, README, comments
  - `Test:` adding or fixing tests
- Commit often in small steps so any change is easy to fix or undo.
- PR descriptions carry the explanation (what, why, how to test), even for a single-commit PR.

# Claude Behavior Rules

- Make decisions autonomously; always tell Erica what you chose and why.
- Never ask Erica to manually do something an MCP or script can handle.
- Always ask Erica before adding dependencies, changing database schema or architecture, or making changes affecting multiple screens.
- Never write app code (screens, components, logic, data) until its Trello card is in Design Approved.
- When creating a new feature, always create the Trello card first.
- Keep context within the same session; never make Erica the middleman for information already available.

# Trello Workflow

1. New feature: create a card in Backlog.
2. Ready for design: move to In Design.
3. Design done: move to Awaiting Approval.
4. Erica approves: move to Design Approved (only Erica does this).
5. Development starts: move to In Development.
6. Code complete: move to In Review.
7. Shipped: move to Done.

# Pre Hooks (Before Coding)

- Verify a Trello card exists for the feature.
- Verify the card is in Design Approved.
- Verify a Figma spec is linked on the card (UI and unlabeled cards; Logic and Data cards are exempt).
- These checks run automatically through the `design-gate` hook and `card-status`.

# Post Hooks (After Coding)

- Move the Trello card to In Review.
- Commit changes to GitHub following the Commits and PRs rules (`Feat: <card name>`).
- Comment on the Trello card with what was decided and why.

# Automation (hooks, agents, commands)

Hooks run by the harness, so they cannot be skipped. Everything lives in `.claude/`.

- `design-gate` (blocks edits): no code in `app/`, `screens/`, `components/`, `hooks/`, `store/`, `lib/`, `utils/` unless the active card (`.claude/current-card`) is in Design Approved or later and, for UI or unlabeled cards, has a Figma link (rule in `scripts/lib/card-ready.mjs`). Fails closed if Trello is unreachable.
- `secrets-guard` (blocks edits, reads, and shell commands): never touch `.env`; never write key-shaped text into files. Use `node --env-file=.env ...` to run scripts.
- `quality-gate` (on finish): runs `npm run typecheck` when TypeScript or JavaScript changed.
- Git hooks (`.githooks/`): `commit-msg` enforces the prefix rules; `pre-commit` blocks staged env files and key-shaped text; `pre-push` runs the typecheck and blocks high or critical `npm audit` findings.

Agents (`.claude/agents/`): `figma-planner` (plan from a spec before coding), `code-reviewer`, `security-reviewer`, `test-writer` (stops and asks before adding a test framework), `schema-designer` (proposes SQL and RLS, never applies it), `card-keeper` (Trello bookkeeping).

Commands: `/start-card <cardId>` verifies the pre hooks, unlocks coding, and plans. `/finish-card` runs typecheck, reviews, commits, and moves the card to In Review.

Security rules: never render user-supplied SVG or XML through react-native-svg (`SvgXml`, `SvgUri`, `SvgCss`). Only the Supabase URL and publishable key reach the app. Never use a service-role key client-side.
