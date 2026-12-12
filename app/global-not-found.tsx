import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteAnalytics } from '@components/layout/analytics';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import './globals.css';

export const metadata: Metadata = {
  title: '404 - Sayfa bulunamadı / Page not found'
};

export default function GlobalNotFound() {
  const tr = getDictionary('tr').notFound;
  const en = getDictionary('en').notFound;

  return (
    <html lang='tr'>
      <body>
        <main id='main' className='min-h-screen flex flex-col items-center justify-center px-4 text-center'>
          <h1 className='text-6xl font-bold'>404</h1>

          <p className='text-xl mt-4'>{tr.message}</p>
          <Link href={getRoutes('tr').home} className='mt-6 px-6 py-3 rounded'>
            {tr.backHome}
          </Link>

          <p className='text-xl mt-8' lang='en'>
            {en.message}
          </p>
          <Link href={getRoutes('en').home} className='mt-6 px-6 py-3 rounded' lang='en' hrefLang='en'>
            {en.backHome}
          </Link>
        </main>
      </body>
      <SiteAnalytics />
    </html>
  );
}
