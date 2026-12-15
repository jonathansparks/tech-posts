// Phase 0 sanity checks: the project is set up the way CLAUDE.md says.
// These tests only read local files. They never touch the network.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Small helper: read a file from the project root as text.
function readProjectFile(name) {
  return readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
}

test('package.json uses ES modules', () => {
  const pkg = JSON.parse(readProjectFile('package.json'));
  assert.equal(pkg.type, 'module');
});

test('.gitignore keeps secrets and private files out of git', () => {
  // Split into lines and trim spaces so the comparison is exact.
  const lines = readProjectFile('.gitignore').split('\n').map((line) => line.trim());
  for (const entry of ['.env', 'resume.md', 'data/', 'output/', 'node_modules/']) {
    assert.ok(lines.includes(entry), `.gitignore is missing "${entry}"`);
  }
});

test('.env.example lists secret names but no values', () => {
  const lines = readProjectFile('.env.example').split('\n').map((line) => line.trim());
  // Keep only "NAME=value" lines, skipping comments and blank lines.
  const settings = lines.filter((line) => line && !line.startsWith('#'));
  for (const line of settings) {
    const value = line.split('=')[1];
    assert.equal(value, '', `.env.example should not contain a value: ${line}`);
  }
});
