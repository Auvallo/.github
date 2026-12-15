import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('profile points to the four projects and their contribution guidance', () => {
  const profile = readFileSync('profile/README.md', 'utf8');
  for (const project of ['community-edition', 'sdk-js', 'home-assistant-mqtt', 'developer-docs'])
    assert.ok(profile.includes(project));
  for (const file of ['CONTRIBUTING.md', '.github/PULL_REQUEST_TEMPLATE.md'])
    assert.match(readFileSync(file, 'utf8'), /synthetic/i);
});
