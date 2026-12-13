import type { APIRequestContext } from '@playwright/test';
import { expect, gotoAndSettle, rejectCookies, siteOrigin, sitemapPaths, test } from './fixtures';

/**
 * Every internal link and asset (pages, images, PDFs, icons, manifest) on
 * every sitemap page must return 200. External links never fail the run:
 * with CHECK_EXTERNAL_LINKS=1 they are checked once and reported as warnings.
 */

/** Results per URL, shared by the tests of this file (they run in one worker). */
const internalStatus = new Map<string, Promise<number>>();
const externalUrls = new Set<string>();

const fetchStatus = (request: APIRequestContext, url: string) => {
  if (!internalStatus.has(url)) {
    internalStatus.set(
      url,
      request
        .get(url, { maxRedirects: 0, failOnStatusCode: false })
        .then((response) => response.status())
        .catch(() => 0)
    );
  }

  return internalStatus.get(url)!;
};

for (const path of sitemapPaths) {
  test(`internal links and assets on ${path}`, async ({ page, context, baseURL, request }) => {
    await rejectCookies(context, baseURL!);
    await gotoAndSettle(page, path);

    const found = await page.evaluate(() => {
      const urls: string[] = [];
      const fragments: string[] = [];

      for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
        const href = anchor.getAttribute('href')!;

        if (href.startsWith('#')) {
          fragments.push(href.slice(1));
        } else {
          urls.push(anchor.href);
        }
      }

      for (const image of document.querySelectorAll<HTMLImageElement>('img')) {
        urls.push(image.currentSrc || image.src);
      }

      for (const element of document.querySelectorAll<HTMLLinkElement>(
        'link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"], link[rel="stylesheet"]'
      )) {
        urls.push(element.href);
      }

      return {
        urls,
        missingFragments: fragments.filter((id) => id && !document.getElementById(decodeURIComponent(id)))
      };
    });

    expect(found.missingFragments, 'in-page links (#id) without a target').toEqual([]);

    const broken: string[] = [];

    for (const raw of new Set(found.urls)) {
      const url = new URL(raw);

      if (!url.protocol.startsWith('http')) {
        continue; // mailto:, tel:
      }

      // Absolute links to the production site are checked against this build.
      const local = url.origin === new URL(baseURL!).origin || url.origin === siteOrigin;

      if (!local) {
        externalUrls.add(url.href);
        continue;
      }

      const target = `${url.pathname}${url.search}`;
      const status = await fetchStatus(request, target);

      if (status !== 200) {
        broken.push(`${status} ${target}`);
      }
    }

    expect(broken, `broken internal links or assets on ${path}`).toEqual([]);
  });
}

test.afterAll(async ({ playwright }) => {
  if (process.env.CHECK_EXTERNAL_LINKS !== '1' || externalUrls.size === 0) {
    return;
  }

  // Requests run in parallel and each is capped at 10s, so this stays well within the limit.
  test.setTimeout(60_000);
  const request = await playwright.request.newContext({ timeout: 10_000 });

  const results = await Promise.all(
    [...externalUrls].map(async (url) => ({
      url,
      status: await request
        .get(url, { failOnStatusCode: false, maxRedirects: 5 })
        .then((response) => response.status())
        .catch(() => 0)
    }))
  );

  for (const { url, status } of results) {
    // 999: LinkedIn's answer to automated requests; not a broken link.
    if (status === 0 || (status >= 400 && status !== 999)) {
      const message = `External link may be broken (${status || 'no response'}): ${url}`;
      console.warn(process.env.GITHUB_ACTIONS ? `::warning::${message}` : message);
    }
  }

  await request.dispose();
});
