// Shared helpers for the Claude Code hooks (no dependencies).
import { readFileSync, existsSync } from 'node:fs';
import { join, relative, isAbsolute } from 'node:path';

export const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();

export function readInput() {
  try {
    return JSON.parse(readFileSync(0, 'utf8') || '{}');
  } catch {
    return {};
  }
}

// Exit code 2 tells Claude Code to block the action and show stderr to Claude.
export function block(message) {
  console.error(message);
  process.exit(2);
}

export function relPath(filePath) {
  if (!filePath) return '';
  return isAbsolute(filePath) ? relative(ROOT, filePath) : filePath;
}

// Minimal .env parser so hooks can reach Trello without printing secrets.
export function loadEnv() {
  const file = join(ROOT, '.env');
  const env = {};
  if (!existsSync(file)) return env;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
  return env;
}
