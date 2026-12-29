import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderIndex } from '../scripts/build-index.mjs';

const entries = JSON.parse(readFileSync(new URL('../index.json', import.meta.url), 'utf8'));

test('the index has eighteen entries, numbered 1 to 18', () => {
  assert.equal(entries.length, 18);
  assert.deepEqual(entries.map((e) => e.n), Array.from({ length: 18 }, (_, i) => i + 1));
});

test('every entry has a repo, a line about what it proves, and a real-looking line', () => {
  for (const e of entries) {
    assert.ok(e.repo && /^[a-z0-9-]+$/.test(e.repo), `bad repo name: ${e.repo}`);
    assert.ok(typeof e.proves === 'string' && e.proves.length > 40, `short line for ${e.repo}`);
  }
});

test('repo names are unique', () => {
  const names = entries.map((e) => e.repo);
  assert.equal(new Set(names).size, names.length);
});

test('every article link is on dev.to and no entry invents one', () => {
  for (const e of entries) {
    if (e.article === null) continue;
    assert.match(e.article, /^https:\/\/dev\.to\/usifz\/[a-z0-9-]+$/, `bad article for ${e.repo}: ${e.article}`);
  }
  const withArticles = entries.filter((e) => e.article).length;
  assert.ok(withArticles >= 15, `only ${withArticles} entries have articles`);
});

test('the rendered table has one row per entry plus a header', () => {
  const table = renderIndex(entries);
  const rows = table.trim().split('\n');
  assert.equal(rows.length, entries.length + 2);
  assert.match(rows[0], /^\| # \| project \| what it proves \| write-up \|$/);
});

test('an entry without an article says so instead of linking nothing', () => {
  const table = renderIndex([{ n: 1, repo: 'x', proves: 'y', article: null }]);
  assert.match(table, /no article/);
  assert.doesNotMatch(table, /\[article\]\(null\)/);
});
