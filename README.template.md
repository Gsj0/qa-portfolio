# QA portfolio: eighteen projects, each with something it proved

Eighteen repositories, built one a day between 13 and 29 December 2026. Each one is small on purpose: one testing idea, built properly, with the run that shows whether it worked. Where a project found a real bug or produced a number that surprised me, that is the line in the index and the subject of the write-up.

Most of them share the same shape: no dependencies where possible, `node --test` or `pytest` for the checks, a GitHub Actions workflow that runs them, and a README that says what the project does not cover.

## The index

<!-- INDEX -->

## How this is kept honest

`index.json` is the source of truth and `scripts/build-index.mjs` writes the table above, so the README cannot drift from the data. Two things run against it:

- `npm test` checks the index itself: eighteen entries, numbered 1 to 18, unique repo names, every entry with a line about what it proves, and every article URL on dev.to.
- `npm run check` fetches every repo and article link once and writes `results/link-check.md`. A portfolio with a dead link is a portfolio nobody trusts, and this is the only claim in the repository that depends on the network.

## What this is not

- Not a tutorial series. Each repo is a working artefact, not a lesson.
- Not exhaustive. Eighteen small projects cover a slice of QA: API, UI, performance, security, accessibility, mobile, data, CI and reporting. Nothing here is production-grade.
- No metrics are invented. Where a project reports a number, the run that produced it is in the repository.

## Links

- Repository: https://github.com/Gsj0/qa-portfolio
- Tags: #QA #Testing #Portfolio
- Write-up: https://dev.to/usifz/eighteen-qa-projects-34-links-and-the-checker-that-keeps-the-index-honest-4012
- Bluesky: https://bsky.app/profile/usifz.bsky.social/post/3n5sbkjow3s2v
- X post: pending (X is closed for now)
