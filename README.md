# Because, Why Not?

An Expo and React Native bucket list app for places, attractions, events, and experiences.

## Development

Run `npm install` and `npm start`, then use Expo's prompts to open the app. Run `npm run typecheck` to check TypeScript.

The current home route is a scaffolding placeholder. Product screens require the Trello and Figma approvals described in [CLAUDE.md](./CLAUDE.md).

## Supabase

The Supabase client is installed but is not yet linked to a Supabase project. Configure `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` (see [.env.example](./.env.example)) before using `getSupabaseClient()` from `src/lib/supabase.ts`. Missing values produce an explicit error when the client is requested.

These public client values are embedded in the app. Never use a Supabase secret or service-role key here. Enable row-level security and appropriate policies for every exposed table.
