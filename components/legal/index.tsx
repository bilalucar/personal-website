import type { ReactNode } from 'react';
import { LEGAL_LAST_UPDATED, PRIVACY_CONTACT_EMAIL } from '@constants/legal';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';

/** Long-form layout shared by the privacy notice and the cookie policy. */
export const LegalPage = ({ lang, title, children }: { lang: Locale; title: string; children: ReactNode }) => {
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${LEGAL_LAST_UPDATED}T00:00:00Z`)
  );

  return (
    <main id='main' className='m-5 md:m-10 lg:m-20'>
      <article className='mx-auto w-full max-w-3xl space-y-10'>
        <header>
          <h1 className='text-3xl font-bold'>{title}</h1>
          <p className='mt-2 text-sm'>
            {getDictionary(lang).legal.lastUpdated} <time dateTime={LEGAL_LAST_UPDATED}>{date}</time>
          </p>
        </header>
        {children}
      </article>
    </main>
  );
};

export const LegalSection = ({ title, id, children }: { title: string; id?: string; children: ReactNode }) => (
  <section id={id} className='space-y-4'>
    <h2 className='text-2xl font-bold'>{title}</h2>
    {children}
  </section>
);

export const LegalList = ({ children }: { children: ReactNode }) => (
  <ul className='list-disc space-y-2 pl-6'>{children}</ul>
);

export const ContactEmail = () => <a href={`mailto:${PRIVACY_CONTACT_EMAIL}`}>{PRIVACY_CONTACT_EMAIL}</a>;

type TableProps = {
  caption: string;
  headers: string[];
  rows: ReactNode[][];
};

/**
 * A table that scrolls on its own on narrow screens, so the page never
 * scrolls sideways. The scroll container is focusable and labelled, so
 * keyboard users can scroll it too.
 */
export const LegalTable = ({ caption, headers, rows }: TableProps) => (
  <div className='overflow-x-auto' tabIndex={0} role='region' aria-label={caption}>
    <table className='w-full min-w-[36rem] border-collapse text-left text-sm'>
      <caption className='sr-only'>{caption}</caption>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} scope='col' className='border-b-2 border-foreground/30 px-3 py-2 align-bottom font-bold'>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((cells, rowIndex) => (
          <tr key={rowIndex}>
            {cells.map((cell, cellIndex) =>
              cellIndex === 0 ? (
                <th
                  key={cellIndex}
                  scope='row'
                  className='border-b border-foreground/20 px-3 py-2 align-top font-semibold'
                >
                  {cell}
                </th>
              ) : (
                <td key={cellIndex} className='border-b border-foreground/20 px-3 py-2 align-top'>
                  {cell}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
