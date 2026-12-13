import { expect, sitemapPaths, siteOrigin, test } from './fixtures';

test.describe.configure({ mode: 'parallel' });

const absolute = (path: string) => new URL(path, siteOrigin).href;

for (const path of sitemapPaths) {
  test(`metadata on ${path}`, async ({ request }) => {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(200);

    const html = await response.text();
    const head = html.slice(0, html.indexOf('</head>'));

    const attr = (pattern: RegExp) => head.match(pattern)?.[1]?.trim();
    // `https://example.com` and `https://example.com/` are the same URL.
    const normalize = (url: string | undefined) => (url ? new URL(url).href : url);

    expect(attr(/<title>([^<]*)<\/title>/), 'title').toBeTruthy();
    expect(attr(/<meta name="description" content="([^"]*)"/), 'meta description').toBeTruthy();
    expect(normalize(attr(/<link rel="canonical" href="([^"]*)"/)), 'canonical').toBe(absolute(path));

    const alternates = Object.fromEntries(
      [...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map(([, lang, href]) => [
        lang,
        normalize(href)
      ])
    );

    expect(Object.keys(alternates).sort(), 'hreflang alternates').toEqual(['en', 'tr', 'x-default']);
    expect(Object.values(alternates), 'hreflang alternates include this page').toContain(absolute(path));
    expect(alternates['x-default'], 'x-default points to the Turkish page').toBe(alternates.tr);
  });
}

test('unknown URL returns 404', async ({ request }) => {
  const response = await request.get('/yok', { failOnStatusCode: false });
  expect(response.status()).toBe(404);
});

test('robots.txt is served and points to the sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt');
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain(`Sitemap: ${siteOrigin}/sitemap.xml`);
});

test('sitemap.xml is served and lists every page', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);

  const locs = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname);
  expect(locs.sort()).toEqual([...sitemapPaths].sort());
  expect(locs.length).toBeGreaterThan(0);
});

test('non-Turkish browsers are redirected from / to /en', async ({ request }) => {
  const response = await request.get('/', { maxRedirects: 0, headers: { 'Accept-Language': 'en-US,en;q=0.9' } });
  expect(response.status()).toBe(307);
  expect(response.headers().location).toMatch(/\/en$/);
});
