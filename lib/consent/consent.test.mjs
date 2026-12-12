import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CONSENT_COOKIE_MAX_AGE,
  expireCookieStrings,
  getCookieDomains,
  isAnalyticsCookie,
  parseConsent,
  readCookie,
  serializeConsentCookie
} from './consent.ts';

describe('readCookie', () => {
  it('finds a cookie among others', () => {
    assert.equal(readCookie('lang=en; cookie_consent=v1.granted; _ga=GA1.1.1', 'cookie_consent'), 'v1.granted');
  });

  it('does not match on a prefix', () => {
    assert.equal(readCookie('cookie_consent_old=v1.granted', 'cookie_consent'), undefined);
  });

  it('returns undefined when missing', () => {
    assert.equal(readCookie('', 'cookie_consent'), undefined);
  });
});

describe('parseConsent', () => {
  it('reads the current version', () => {
    assert.equal(parseConsent('v1.granted'), 'granted');
    assert.equal(parseConsent('v1.denied'), 'denied');
  });

  it('treats other versions and garbage as unset', () => {
    assert.equal(parseConsent('v0.granted'), 'unset');
    assert.equal(parseConsent('granted'), 'unset');
    assert.equal(parseConsent('v1.maybe'), 'unset');
    assert.equal(parseConsent(undefined), 'unset');
  });
});

describe('serializeConsentCookie', () => {
  it('writes a 6-month first-party cookie', () => {
    assert.equal(CONSENT_COOKIE_MAX_AGE, 15552000);
    assert.equal(
      serializeConsentCookie('denied', { secure: true }),
      'cookie_consent=v1.denied; Max-Age=15552000; Path=/; SameSite=Lax; Secure'
    );
    assert.ok(!serializeConsentCookie('granted', { secure: false }).includes('Secure'));
  });
});

describe('analytics cookies', () => {
  it('recognises GA cookies only', () => {
    for (const name of ['_ga', '_ga_6JSN30ZXWX', '_gid']) {
      assert.ok(isAnalyticsCookie(name), name);
    }

    for (const name of ['lang', 'cookie_consent', '_gat_x', 'ga']) {
      assert.ok(!isAnalyticsCookie(name), name);
    }
  });

  it('lists every domain GA may have used', () => {
    assert.deepEqual(getCookieDomains('www.bilalucar.com'), [undefined, 'www.bilalucar.com', 'bilalucar.com']);
    assert.deepEqual(getCookieDomains('localhost'), [undefined]);
    assert.deepEqual(getCookieDomains('127.0.0.1'), [undefined]);
  });

  it('expires a cookie on each of those domains', () => {
    assert.deepEqual(expireCookieStrings('_ga', 'bilalucar.com'), [
      '_ga=; Max-Age=0; Path=/; SameSite=Lax',
      '_ga=; Max-Age=0; Path=/; Domain=bilalucar.com; SameSite=Lax'
    ]);
  });
});
