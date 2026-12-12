'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@i18n/config';
import { switchLocalePath } from '@i18n/routes';
import { getDictionary } from '@i18n/dictionaries';

export const LanguageSwitcher = ({ lang, className }: { lang: Locale; className?: string }) => {
  const pathname = usePathname();
  const target: Locale = lang === 'tr' ? 'en' : 'tr';
  const { label, title } = getDictionary(lang).languageSwitcher;

  return (
    <Link href={switchLocalePath(pathname, target)} hrefLang={target} lang={target} title={title} className={className}>
      {label}
    </Link>
  );
};
