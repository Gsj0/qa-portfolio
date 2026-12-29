#!/usr/bin/env node
// Reads index.json and writes the README table. The JSON is the source of truth so the
// index can be tested (18 entries, unique repos, every entry with a line and a link).
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function renderIndex(entries) {
  const lines = [
    '| # | project | what it proves | write-up |',
    '| --- | --- | --- | --- |',
  ];
  for (const e of entries) {
    const repo = `[${e.repo}](https://github.com/Gsj0/${e.repo})`;
    const article = e.article ? `[article](${e.article})` : 'no article (covered in the shared thread)';
    lines.push(`| ${e.n} | ${repo} | ${e.proves} | ${article} |`);
  }
  return lines.join('\n');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const entries = JSON.parse(readFileSync(path.join(root, 'index.json'), 'utf8'));
  const table = renderIndex(entries);
  const readme = readFileSync(path.join(root, 'README.template.md'), 'utf8');
  writeFileSync(path.join(root, 'README.md'), readme.replace('<!-- INDEX -->', table));
  console.log(`wrote README.md with ${entries.length} entries`);
}
