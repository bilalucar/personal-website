'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, Locale, localeNames, locales } from '@i18n/config';
import { switchLocalePath } from '@i18n/routes';
import { getDictionary } from '@i18n/dictionaries';
import { trackAttributes } from '@lib/analytics/events';

/** Remembers the visitor's choice so that `/` opens in this language next time (see proxy.ts). */
const rememberLocale = (locale: Locale) => {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';

  document.cookie = `${LOCALE_COOKIE}=${locale}; Max-Age=${LOCALE_COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
};

export const LanguageSwitcher = ({ lang, className }: { lang: Locale; className?: string }) => {
  const pathname = usePathname();

  return (
    <nav aria-label={getDictionary(lang).languageSwitcher.label} className={className}>
      <ul className='flex items-center justify-center'>
        {locales.map((locale, index) => {
          const isCurrent = locale === lang;
          const href = switchLocalePath(pathname, locale);

          return (
            <li key={locale} className='flex items-center'>
              {index > 0 && (
                <span className='mx-2' aria-hidden='true'>
                  ·
                </span>
              )}
              <Link
                href={href}
                hrefLang={locale}
                lang={locale}
                aria-current={isCurrent ? 'true' : undefined}
                className={isCurrent ? 'font-bold' : undefined}
                onClick={() => rememberLocale(locale)}
                {...(isCurrent
                  ? {}
                  : trackAttributes('language_switch', { from_lang: lang, to_lang: locale, link_url: href }))}
              >
                {localeNames[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
