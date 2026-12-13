/**
 * Lighthouse CI: `npm run lhci` (after `npm run build`). See docs/quality-checks.md.
 * Thresholds sit a little below measured scores so that run-to-run noise does
 * not fail the build; accessibility and SEO are kept strict.
 */
const PORT = 3200;
const pages = ['/', '/is-deneyimi', '/is-deneyimi/letgo', '/projeler/deskset', '/en'];

module.exports = {
  ci: {
    collect: {
      startServerCommand: `npm run start -- --port ${PORT}`,
      startServerReadyPattern: 'Ready',
      url: pages.map((path) => `http://localhost:${PORT}${path}`),
      numberOfRuns: 3,
      settings: {
        // Turkish browser, so `/` is not redirected to `/en`. No consent cookie:
        // the banner is open as on a first visit and Google Analytics never loads.
        extraHeaders: JSON.stringify({ 'Accept-Language': 'tr-TR,tr;q=0.9' }),
        // Vercel Web Analytics exists only on Vercel; locally its script would be a 404.
        blockedUrlPatterns: ['*/_vercel/*', '*googletagmanager.com*', '*google-analytics.com*'],
        chromeFlags: '--no-sandbox'
      }
    },
    assert: {
      aggregationMethod: 'median-run',
      assertions: {
        // Measured locally (mobile, simulated throttling, median of 3): 1.00 in every
        // category on every page; LCP 0.75-1.5 s, CLS 0, TBT < 15 ms.
        // Performance depends on the runner's CPU, so it has the widest margin.
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        // Core Web Vitals "good" limits (TBT stands in for INP in a lab run).
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }]
      }
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci/reports'
    }
  }
};
