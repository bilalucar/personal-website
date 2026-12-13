# Quality checks

Every pull request and every push to `main` runs `.github/workflows/quality.yml`
(Node 24, about 5 minutes). It fails when the site's accessibility, SEO, links
or performance get worse.

| Step | Command | What fails it |
| --- | --- | --- |
| Lint | `npm run lint` | ESLint errors |
| Unit tests | `npm test` | `lib/**/*.test.mjs` |
| Build | `npm run build` | type or build errors |
| E2E | `npm run test:e2e` | see below |
| Lighthouse | `npm run lhci` | scores or Core Web Vitals under the limits |

## Running locally

E2E and Lighthouse run against the production build, so build first:

```bash
npm run build
npx playwright install chromium   # once
npm run test:e2e
npm run lhci                       # needs Google Chrome installed
```

`npm run quality` runs everything in the same order as CI.

- Playwright starts `next start` on port 3100 (or reuses a server already
  running there; set `E2E_PORT` to change it). A reused server keeps serving
  the build it started with: restart it after `npm run build`. Lighthouse
  starts its own on port 3200.
- Reports: `playwright-report/index.html` (`npx playwright show-report`) and
  `.lighthouseci/reports/*.report.html`. In CI both are uploaded as artifacts
  of the workflow run (`playwright-report`, `lighthouse-reports`).
- Run one file or page: `npx playwright test e2e/seo.spec.ts`,
  `npx playwright test -g "/is-deneyimi/letgo"`.

## What the E2E tests check

The page list comes from `app/sitemap.ts`, so a new page in the sitemap is
tested automatically, in Turkish and English.

- `e2e/accessibility.spec.ts`: axe (WCAG 2.2 AA + best practices) finds no
  violations, both with the cookie banner open (first visit) and after
  rejecting it; exactly one `h1`; no horizontal scrolling at 320px width.
- `e2e/links.spec.ts`: every internal link and asset (pages, images, PDFs,
  icons, manifest) returns 200 and every `#id` link has a target. Absolute
  links to `https://www.bilalucar.com` are checked against the local build.
  External links are checked only with `CHECK_EXTERNAL_LINKS=1` (set in CI)
  and are reported as warnings; they never fail the run.
- `e2e/seo.spec.ts`: every page has a title, a meta description, a canonical
  URL pointing to itself and `hreflang` alternates for `tr`, `en` and
  `x-default`; `/yok` returns 404; `robots.txt` and `sitemap.xml` are served
  and the sitemap lists every page; non-Turkish browsers are redirected from
  `/` to `/en`.

## Analytics

The tests never send data to Google Analytics: requests to Google's analytics
hosts are blocked (and the test fails if one is even attempted without
consent), the cookie banner is rejected or left unanswered, and the Vercel
Analytics script is stubbed. Lighthouse runs with the banner unanswered, so GA
never loads, and blocks the same hosts.

## Lighthouse limits

`lighthouserc.cjs` runs 3 times (mobile, simulated throttling) on `/`,
`/is-deneyimi`, `/is-deneyimi/letgo`, `/projeler/deskset` and `/en` and checks the median run.
When the limits were set every category scored 1.00 on every page locally, so:

- performance ≥ 0.90 (depends on the runner's CPU, so the widest margin);
- accessibility, best practices, SEO ≥ 0.95;
- LCP ≤ 2.5 s, CLS ≤ 0.05, TBT ≤ 200 ms.

If a change makes a limit fail, fix the cause rather than lowering the limit.
