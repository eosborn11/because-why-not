# Because Why Not?

An Expo and React Native bucket list app for places, attractions, events, and experiences. Items are "missions", and each one can have an itinerary of entries.

## Where the app is today

Home and the other screens (items, itineraries, sign in and sign up, account, forgot password, and their error, loading and offline states) are built. They run on sample data in `src/constants/sample-data.ts`. Nothing is connected to Supabase yet.

In a development build, a small DEV pill sits at the bottom-left. Tap it to jump to any screen or state.

## Run it

```bash
npm install
npm start          # Expo dev server; press i for iOS or a for Android
npm run ios        # start and open the iOS simulator
npm run android    # start and open the Android emulator
```

The iOS and Android commands need Xcode or Android Studio set up, or Expo Go on a phone.

Checks:

```bash
npm run typecheck  # TypeScript
npm test           # Jest tests, which live beside the code as *.test.ts(x)
```

## Environment files

- `.env.local` holds the two Supabase values the app reads (see [.env.example](./.env.example) for the names). Expo loads it automatically.
- `.env` holds only the keys for the Trello script in `scripts/`. The app never uses it.
- Both are gitignored. Never commit them.

## Supabase

The Supabase client is installed but is not yet linked to a Supabase project. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` before using `getSupabaseClient()` from `src/lib/supabase.ts`. Missing values produce an explicit error when the client is requested.

These public client values are embedded in the app. Never use a Supabase secret or service-role key here. Enable row-level security and appropriate policies for every exposed table.

## Folders

```text
src/app/          routes only, one-line files that re-export a screen
src/screens/      one folder per screen (screen, styles, functions, tests)
src/components/   shared components
src/hooks/        custom hooks
src/store/        Zustand stores (empty for now)
src/lib/          Supabase client and config
src/utils/        shared helper functions
src/constants/    theme tokens and sample data
scripts/          workflow tooling (Trello script, hook helpers)
.claude/          hooks, agents and commands for Claude Code
```

## When `npm audit` blocks a push

The pre-push hook blocks high and critical findings. When that happens:

1. Check whether the flagged package reaches code that ships in the app, or only dev tooling.
2. Open a small `Setup:` PR that fixes it, usually an entry in `overrides` in `package.json`.
3. Get Erica's OK before merging it.

## How work gets done

Every change starts as a Trello card, and screens need an approved Figma design first. The full workflow, rules and hooks are in [CLAUDE.md](./CLAUDE.md). Expo-specific guidance for agents is in [AGENTS.md](./AGENTS.md).
