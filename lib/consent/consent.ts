/**
 * Cookie consent: the stored value and its pure helpers.
 *
 * No runtime imports, so this file works in server components, client
 * components and plain `node --test` alike. The client store is in `store.ts`.
 */

/** A choice the visitor made. */
export type ConsentChoice = 'granted' | 'denied';

/** `unset`: no valid choice stored yet. `unknown`: not known yet (server render, before hydration). */
export type ConsentState = ConsentChoice | 'unset' | 'unknown';

export const CONSENT_COOKIE = 'cookie_consent';

/**
 * Bump to ask everyone again (for example when the cookie policy adds a new
 * analytics provider). Values with another version are treated as unset.
 */
export const CONSENT_VERSION = 'v1';

/** 6 months, for both accept and reject. */
export const CONSENT_COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

const isChoice = (value: string | undefined): value is ConsentChoice => value === 'granted' || value === 'denied';

/** Returns the value of cookie `name` in a `document.cookie` string. */
export const readCookie = (cookieHeader: string, name: string): string | undefined => {
  for (const part of cookieHeader.split(';')) {
    const index = part.indexOf('=');
    const key = (index === -1 ? part : part.slice(0, index)).trim();

    if (key === name) {
      return index === -1 ? '' : part.slice(index + 1).trim();
    }
  }

  return undefined;
};

/** `v1.granted` -> `granted`; anything else -> `unset`. */
export const parseConsent = (value: string | undefined): ConsentChoice | 'unset' => {
  const [version, choice] = (value ?? '').split('.');

  return version === CONSENT_VERSION && isChoice(choice) ? choice : 'unset';
};

export const serializeConsentCookie = (choice: ConsentChoice, { secure }: { secure: boolean }) =>
  `${CONSENT_COOKIE}=${CONSENT_VERSION}.${choice}; Max-Age=${CONSENT_COOKIE_MAX_AGE}; Path=/; SameSite=Lax${
    secure ? '; Secure' : ''
  }`;

/** Google Analytics cookies: `_ga`, `_ga_<container id>` and the legacy `_gid`. */
export const isAnalyticsCookie = (name: string) => name === '_ga' || name.startsWith('_ga_') || name === '_gid';

/**
 * Domains a cookie may have been set on for `hostname`, so that it can be
 * deleted: GA writes to the highest domain it can (`.bilalucar.com` for
 * `www.bilalucar.com`). `undefined` stands for a host-only cookie.
 * `www.bilalucar.com` -> `[undefined, 'www.bilalucar.com', 'bilalucar.com']`
 */
export const getCookieDomains = (hostname: string): (string | undefined)[] => {
  const labels = hostname.split('.');
  const domains: (string | undefined)[] = [undefined];

  if (labels.length < 2 || /^[\d.]+$/.test(hostname)) {
    return domains;
  }

  for (let index = 0; index < labels.length - 1; index++) {
    domains.push(labels.slice(index).join('.'));
  }

  return domains;
};

/** `Set-Cookie`-style strings that expire `name` on every domain from `getCookieDomains`. */
export const expireCookieStrings = (name: string, hostname: string) =>
  getCookieDomains(hostname).map(
    (domain) => `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}; SameSite=Lax`
  );
