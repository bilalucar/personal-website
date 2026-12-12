import { NextRequest, NextResponse } from 'next/server';
import { defaultLocale, isLocale, Locale, LOCALE_COOKIE } from '@i18n/config';
import { getRoutes } from '@i18n/routes';

/**
 * Returns the primary language subtag with the highest quality value in an
 * Accept-Language header, e.g. "en-US,en;q=0.9,tr;q=0.8" -> "en".
 */
const getPreferredLanguage = (header: string | null): string | undefined => {
  if (!header) {
    return undefined;
  }

  const ranges = header
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.map((param) => param.trim()).find((param) => param.startsWith('q='));
      const quality = q ? Number(q.slice(2)) : 1;

      return { language: tag.trim().split('-')[0].toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality, index };
    })
    .filter(({ language, quality }) => language && language !== '*' && quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  return ranges[0]?.language;
};

/**
 * Only the root URL is localized by preference: an explicit choice stored in
 * the cookie wins, otherwise any browser language other than Turkish gets the
 * English home page. Deep links are never redirected (see `config.matcher`).
 */
const getLocale = (request: NextRequest): Locale => {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;

  if (isLocale(cookie)) {
    return cookie;
  }

  const preferred = getPreferredLanguage(request.headers.get('accept-language'));

  return !preferred || preferred === defaultLocale ? defaultLocale : 'en';
};

export function proxy(request: NextRequest) {
  const locale = getLocale(request);
  const response =
    locale === defaultLocale
      ? NextResponse.next()
      : NextResponse.redirect(new URL(getRoutes(locale).home, request.url), 307);

  response.headers.set('Vary', 'Accept-Language, Cookie');

  if (locale !== defaultLocale) {
    response.headers.set('Cache-Control', 'private, no-store');
  }

  return response;
}

export const config = {
  matcher: '/'
};
