import type { ReactNode } from 'react';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { Header } from '@components/layout/header';
import { Footer } from '@components/layout/footer';
import { SiteAnalytics } from '@components/layout/analytics';
import { ConsentBanner } from '@components/consent/consent-banner';
import { trackAttributes } from '@lib/analytics/events';

export const RootShell = ({ lang, children }: { lang: Locale; children: ReactNode }) => {
  return (
    <html lang={lang}>
      <body>
        <a href='#main' className='skip-link' {...trackAttributes('skip_link_click', {})}>
          {getDictionary(lang).a11y.skipToContent}
        </a>
        <ConsentBanner lang={lang} />
        <div className='flex flex-col min-h-screen'>
          <Header lang={lang} />
          <div className='flex flex-col flex-1'>{children}</div>
          <Footer lang={lang} />
        </div>
      </body>
      <SiteAnalytics />
    </html>
  );
};
