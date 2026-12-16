import type { Locale } from '@i18n/config';

export type Article = {
  /** Stable id, sent as `item_id` in `article_click`. */
  id: string;
  title: string;
  url: string;
  /** Publication date, YYYY-MM-DD. */
  published: string;
  /** Medium publication the article appeared in; omitted for posts on the personal profile. */
  publication?: string;
  /** Language the article is written in. */
  lang: Locale;
};

/**
 * Articles from https://medium.com/@bilalucar, newest first.
 * Kept as a static list so the build does not depend on Medium's RSS feed.
 */
export const ARTICLES: Article[] = [
  {
    id: 'dubai-2-months',
    title: 'Dubai’de 2 Ay',
    url: 'https://bilalucar.medium.com/dubaide-2-ay-dil-e%C4%9Fitimi-gezi-08f7e5fefc94',
    published: '2024-09-04',
    lang: 'tr'
  },
  {
    id: 'angular-standalone-components',
    title: 'Angular - Standalone Components',
    url: 'https://medium.com/sahibinden-technology/angular-standalone-components-251e5790fd57',
    published: '2023-02-01',
    publication: 'Sahibinden Technology',
    lang: 'tr'
  }
];
