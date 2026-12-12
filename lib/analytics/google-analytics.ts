import { expireCookieStrings, isAnalyticsCookie } from '@lib/consent/consent';
import { GA_COOKIE_EXPIRES, GA_MEASUREMENT_ID } from './config';
import type { Gtag } from './gtag';

/**
 * Google Analytics in Consent Mode v2, basic implementation: gtag.js is only
 * added to the page after the visitor accepts. Until then nothing is sent to
 * Google and no `_ga` cookie exists.
 */

const DISABLE_KEY = `ga-disable-${GA_MEASUREMENT_ID}` as const;

let loaded = false;

const gtag: Gtag = (...args: unknown[]) => {
  window.gtag?.(...(args as Parameters<Gtag>));
};

export const loadGoogleAnalytics = () => {
  window[DISABLE_KEY] = false;

  if (loaded) {
    // Accepted again after withdrawing on the same page: gtag.js is already there.
    gtag('consent', 'update', { analytics_storage: 'granted' });

    return;
  }

  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // gtag.js expects the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  } as Gtag;

  // Defaults first, before gtag.js loads. Ad signals stay denied: the site has no ads.
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: GA_COOKIE_EXPIRES
  });

  const script = document.createElement('script');

  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

/** Deletes every GA cookie, on every domain GA may have written it to. */
export const deleteAnalyticsCookies = () => {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter(isAnalyticsCookie);

  for (const name of names) {
    for (const cookie of expireCookieStrings(name, window.location.hostname)) {
      document.cookie = cookie;
    }
  }
};

/**
 * No consent (never given, rejected or withdrawn): GA stops sending, also
 * when gtag.js is already loaded on this page, and its cookies are deleted.
 * This also removes `_ga` cookies left from before consent was asked.
 */
export const disableGoogleAnalytics = () => {
  if (loaded) {
    gtag('consent', 'update', { analytics_storage: 'denied' });
  }

  window[DISABLE_KEY] = true;
  deleteAnalyticsCookies();
};
