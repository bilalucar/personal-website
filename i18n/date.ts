import type { Locale } from './config';
import { getDictionary } from './dictionaries';

export const formatDateRange = (lang: Locale, start: string, end?: string) =>
  `${start} – ${end ?? getDictionary(lang).present}`;
