export const locales = ['tr', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'tr';

export type Localized<T> = Record<Locale, T>;

/** Language names shown in their own language (endonyms). */
export const localeNames: Localized<string> = {
  tr: 'Türkçe',
  en: 'English'
};

/** Cookie that stores the visitor's explicit language choice. */
export const LOCALE_COOKIE = 'lang';

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const isLocale = (value: string | undefined): value is Locale => locales.some((locale) => locale === value);
