import { test as base, type BrowserContext, type Page } from '@playwright/test';
import sitemap from '../app/sitemap';
import { SITE_URL } from '../constants/profile';
import { CONSENT_COOKIE, CONSENT_VERSION } from '../lib/consent/consent';

/** Hosts that receive analytics data. Tests never let a request reach them. */
const ANALYTICS_HOSTS = ['googletagmanager.com', 'google-analytics.com', 'analytics.google.com', 'doubleclick.net'];

const isAnalyticsHost = (hostname: string) =>
  ANALYTICS_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));

/** Every page in the sitemap as a site-relative path, e.g. `/is-deneyimi/letgo`. */
export const sitemapPaths: string[] = sitemap().map(({ url }) => new URL(url).pathname);

export const siteOrigin = new URL(SITE_URL).origin;

/**
 * Blocks analytics requests (GA, and the Vercel Web Analytics script, which
 * only exists on Vercel) and records any attempt, so tests can assert that
 * none was made without consent.
 */
const blockAnalytics = async (context: BrowserContext, attempts: string[]) => {
  await context.route(
    (url) => isAnalyticsHost(url.hostname),
    (route) => {
      attempts.push(route.request().url());

      return route.abort('blockedbyclient');
    }
  );
  await context.route('**/_vercel/**', (route) => route.fulfill({ status: 204, body: '' }));
};

/** Stores a "rejected" consent choice, so the banner stays closed. */
export const rejectCookies = (context: BrowserContext, baseURL: string) =>
  context.addCookies([{ name: CONSENT_COOKIE, value: `${CONSENT_VERSION}.denied`, url: baseURL }]);

export const test = base.extend<{ analyticsAttempts: string[] }>({
  analyticsAttempts: async ({}, provide) => {
    await provide([]);
  },
  page: async ({ page, context, analyticsAttempts }, provide) => {
    await blockAnalytics(context, analyticsAttempts);
    await provide(page);
  }
});

export const expect = test.expect;

/** Waits until the page is hydrated and client-only UI (the consent banner) has rendered. */
export const gotoAndSettle = async (page: Page, path: string) => {
  const response = await page.goto(path, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle');

  return response;
};
