# QA portfolio: eighteen projects, each with something it proved

Eighteen repositories, built one a day between 13 and 29 December 2026. Each one is small on purpose: one testing idea, built properly, with the run that shows whether it worked. Where a project found a real bug or produced a number that surprised me, that is the line in the index and the subject of the write-up.

Most of them share the same shape: no dependencies where possible, `node --test` or `pytest` for the checks, a GitHub Actions workflow that runs them, and a README that says what the project does not cover.

## The index

| # | project | what it proves | write-up |
| --- | --- | --- | --- |
| 1 | [api-testing-postman](https://github.com/Gsj0/api-testing-postman) | A Postman collection driven by Newman in CI, so a contract change fails the build instead of the customer. | no article (covered in the shared thread) |
| 2 | [manual-testing-portfolio](https://github.com/Gsj0/manual-testing-portfolio) | Manual test plans and session notes with evidence per case, in the shape a hiring manager can read. | no article (covered in the shared thread) |
| 3 | [ui-testing-playwright](https://github.com/Gsj0/ui-testing-playwright) | Playwright tests over a demo storefront, covering the cart and checkout paths end to end. | [article](https://dev.to/usifz/what-automating-a-demo-storefront-taught-me-that-manual-testing-missed-3a45) |
| 4 | [api-testing-pytest](https://github.com/Gsj0/api-testing-pytest) | A pytest contract suite against a practice API: the money did not add up, and the suite said where. | [article](https://dev.to/usifz/the-money-did-not-add-up-what-a-pytest-contract-suite-caught-on-a-practice-api-1knm) |
| 5 | [load-testing-k6](https://github.com/Gsj0/load-testing-k6) | A k6 run to 300 virtual users on a test environment, reported honestly when nothing broke. | [article](https://dev.to/usifz/300-virtual-users-did-not-break-it-and-that-is-the-honest-result-3pp1) |
| 6 | [api-security-checklist](https://github.com/Gsj0/api-security-checklist) | The OWASP API Top 10 as checks against a deliberately weak local lab, one test per category. | [article](https://dev.to/usifz/a-security-checklist-is-only-worth-what-its-checks-can-prove-123m) |
| 7 | [accessibility-audit](https://github.com/Gsj0/accessibility-audit) | An accessibility audit of a demo storefront: the cart link no keyboard user could reach. | [article](https://dev.to/usifz/the-cart-nobody-could-reach-an-accessibility-audit-of-a-demo-storefront-pn) |
| 8 | [mobile-testing](https://github.com/Gsj0/mobile-testing) | Mobile checks that catch what desktop misses: the menu button that is 20 pixels. | [article](https://dev.to/usifz/the-menu-button-is-20-pixels-what-mobile-testing-catches-that-desktop-misses-4mf) |
| 9 | [data-driven-api-testing](https://github.com/Gsj0/data-driven-api-testing) | Ten rows of data through a data-driven API suite, and the two server errors they found. | [article](https://dev.to/usifz/ten-rows-of-data-two-server-errors-what-a-data-driven-api-suite-found-2f5k) |
| 10 | [test-data-generator](https://github.com/Gsj0/test-data-generator) | A test data generator that failed its own checks three times before it was allowed to pass. | [article](https://dev.to/usifz/my-test-data-generator-failed-its-own-checks-three-times-j45) |
| 11 | [regression-test-design](https://github.com/Gsj0/regression-test-design) | A regression suite as data: 24 tests, four selection strategies, measured on 14 real changes. | [article](https://dev.to/usifz/the-dumb-regression-strategy-nearly-beat-the-clever-one-hld) |
| 12 | [bug-severity-toolkit](https://github.com/Gsj0/bug-severity-toolkit) | Severity as a floor and priority as a judgement, with a lint for reports nobody could reproduce. | [article](https://dev.to/usifz/severity-is-a-floor-not-a-sum-45k) |
| 13 | [exploratory-sessions](https://github.com/Gsj0/exploratory-sessions) | Six SBTM session sheets with a validator, and a debrief that counts kinds of exploration. | [article](https://dev.to/usifz/six-sessions-three-findings-and-two-that-were-the-same-look-2dho) |
| 14 | [sql-for-testers](https://github.com/Gsj0/sql-for-testers) | Eight SQL data checks that prove they can fail, plus the three wrong versions that missed the defect. | [article](https://dev.to/usifz/null-is-not-unequal-three-sql-checks-i-had-to-fix-50p4) |
| 15 | [gh-actions-test-matrix](https://github.com/Gsj0/gh-actions-test-matrix) | A matrix that plans its shards from measured durations, and the honest 3% that bought. | [article](https://dev.to/usifz/six-test-files-three-shards-and-a-3-win-67e) |
| 16 | [contract-mock-api](https://github.com/Gsj0/contract-mock-api) | A mock that validates the contract: 0 of 5 broken clients caught when lenient, 5 of 5 when strict. | [article](https://dev.to/usifz/my-mock-api-passed-five-broken-clients-then-failed-all-five-4kal) |
| 17 | [test-metrics-dashboard](https://github.com/Gsj0/test-metrics-dashboard) | Metrics from 20 real JUnit runs: the 99.5% pass rate that hid a flake and a slow test. | [article](https://dev.to/usifz/a-995-pass-rate-hid-one-flake-and-a-test-that-eats-half-the-suite-1j5j) |
| 18 | [e2e-api-ui](https://github.com/Gsj0/e2e-api-ui) | An end-to-end suite driving a form flow like a browser, and the API that created two orders from one. | [article](https://dev.to/usifz/my-end-to-end-suite-found-the-api-creating-two-orders-from-one-request-1joh) |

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
