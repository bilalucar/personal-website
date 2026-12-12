import type { ReactNode } from 'react';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';

type Props = {
  href: string;
  lang: Locale;
  rel?: string;
  hrefLang?: string;
  className?: string;
  children: ReactNode;
};

/** A link that opens in a new tab and says so to screen reader users. */
export const ExternalLink = ({ href, lang, rel = 'noopener noreferrer', hrefLang, className, children }: Props) => {
  return (
    <a href={href} target='_blank' rel={rel} hrefLang={hrefLang} className={className}>
      {children}
      <span className='sr-only'>{` ${getDictionary(lang).a11y.newTab}`}</span>
    </a>
  );
};
