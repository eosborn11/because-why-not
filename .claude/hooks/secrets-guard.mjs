#!/usr/bin/env node
// PreToolUse: keep secrets out of chat, files, and git.
//  - blocks reading/editing .env (the .env.example template is fine)
//  - blocks shell commands that touch .env (--env-file=.env for the Trello script is fine)
//  - blocks writing text that looks like a real key into any file
import { readInput, block, relPath } from './lib.mjs';

const input = readInput();
const tool = input.tool_name;
const ti = input.tool_input || {};

const isEnvFile = (p) => /(^|\/)\.env(\.[^/]*)?$/.test(p) && !/\.env\.example$/.test(p);

if (ti.file_path && isEnvFile(relPath(ti.file_path))) {
  block('Blocked: .env holds real secrets and stays out of chat. Erica edits it by hand; use .env.example for new variable names.');
}

if (tool === 'Bash' && ti.command) {
  const cmd = ti.command.replace(/--env-file=\.env(?![.\w])/g, '');
  if (/(^|[\s"'=/])\.env(?!\.example)(?![\w-])/.test(cmd)) {
    block('Blocked: this command touches .env. Secrets never get printed, copied, or staged. Use `node --env-file=.env ...` to run scripts.');
  }
  if (/git\s+add\s+(-f|--force)/.test(cmd)) block('Blocked: git add --force can stage ignored files like .env.');
}

const text = [ti.content, ti.new_string, ...(ti.edits || []).map((e) => e.new_string)].filter(Boolean).join('\n');
const patterns = [
  [/eyJ[\w-]{20,}\.[\w-]{20,}\.[\w-]{20,}/, 'a JWT (Supabase keys look like this)'],
  [/sb_secret_[\w-]+/, 'a Supabase secret key'],
  [/SUPABASE_SERVICE_ROLE/i, 'a Supabase service-role key name (never used client-side)'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
  [/\bATTA[\w]{20,}/, 'a Trello token'],
  [/\b[a-f0-9]{64}\b/, 'a 64-character hex token'],
];
for (const [re, label] of patterns) {
  if (re.test(text)) block(`Blocked: that content looks like ${label}. Put it in .env (gitignored), never in code.`);
}
process.exit(0);
