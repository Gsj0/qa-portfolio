#!/usr/bin/env node
// One GET per link, sequential and polite, and a report you can read. It checks the repo
// and the article for every project, because a portfolio with a dead link is a portfolio
// nobody trusts. Runs in CI, where there is network; it says so when it cannot reach one.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entries = JSON.parse(readFileSync(path.join(root, 'index.json'), 'utf8'));

async function status(url) {
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'qa-portfolio-link-check' } });
    return res.status;
  } catch (error) {
    return `unreachable: ${error.message}`;
  }
}

const rows = [];
for (const e of entries) {
  const repoUrl = `https://github.com/Gsj0/${e.repo}`;
  const repoStatus = await status(repoUrl);
  const articleStatus = e.article ? await status(e.article) : 'n/a';
  rows.push({ n: e.n, repo: e.repo, repoUrl, repoStatus, article: e.article, articleStatus });
}

const ok = (s) => s === 200 || s === 'n/a';
const lines = [
  '# Link check',
  '',
  `Checked ${rows.length} projects.`,
  '',
  '| # | repo | repo status | article status |',
  '| --- | --- | --- | --- |',
  ...rows.map((r) => `| ${r.n} | ${r.repo} | ${r.repoStatus} | ${r.articleStatus} |`),
  '',
];
mkdirSync(path.join(root, 'results'), { recursive: true });
writeFileSync(path.join(root, 'results', 'link-check.md'), lines.join('\n'));
console.log(lines.join('\n'));
const bad = rows.filter((r) => !ok(r.repoStatus) || !ok(r.articleStatus));
if (bad.length) process.exitCode = 1;
