import type { ReactNode } from 'react';
import type { Locale } from '@i18n/config';
import { Header } from '@components/layout/header';
import { Footer } from '@components/layout/footer';
import { SiteAnalytics } from '@components/layout/analytics';

export const RootShell = ({ lang, children }: { lang: Locale; children: ReactNode }) => {
  return (
    <html lang={lang}>
      <body>
        <div className='flex flex-col h-screen'>
          <Header lang={lang} />
          <div className='flex flex-col flex-1 bg-muted'>{children}</div>
          <Footer lang={lang} />
        </div>
      </body>
      <SiteAnalytics />
    </html>
  );
};
