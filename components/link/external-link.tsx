import type { ReactNode } from 'react';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import type { TrackAttributes } from '@lib/analytics/events';

type Props = {
  href: string;
  lang: Locale;
  rel?: string;
  hrefLang?: string;
  className?: string;
  /** Analytics attributes from `trackAttributes`. */
  track?: TrackAttributes;
  children: ReactNode;
};

/** A link that opens in a new tab and says so to screen reader users. */
export const ExternalLink = ({
  href,
  lang,
  rel = 'noopener noreferrer',
  hrefLang,
  className,
  track,
  children
}: Props) => {
  return (
    <a href={href} target='_blank' rel={rel} hrefLang={hrefLang} className={className} {...track}>
      {children}
      <span className='sr-only'>{` ${getDictionary(lang).a11y.newTab}`}</span>
    </a>
  );
};
