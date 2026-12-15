#!/usr/bin/env node
// Stop: before Claude says "done", typecheck if any TypeScript/JavaScript changed.
import { execSync, spawnSync } from 'node:child_process';
import { ROOT, readInput, block } from './lib.mjs';

const input = readInput();
if (input.stop_hook_active) process.exit(0); // never loop

let changed = '';
try {
  changed = execSync('git status --porcelain', { cwd: ROOT, encoding: 'utf8' });
} catch {
  process.exit(0);
}
if (!/\.(tsx?|jsx?)\s*$/m.test(changed)) process.exit(0);

const r = spawnSync('npm', ['run', 'typecheck', '--silent'], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
if (r.status !== 0) {
  const out = `${r.stdout || ''}${r.stderr || ''}`.trim().split('\n').slice(-40).join('\n');
  block(`Typecheck failed. Fix these before finishing:\n${out}`);
}
process.exit(0);
