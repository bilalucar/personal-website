import Link from 'next/link';
import { Section } from '@components/section';
import { EDUCATION } from '@constants/education';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { formatDateRange } from '@i18n/date';

export const EducationList = ({ lang }: { lang: Locale }) => {
  const dictionary = getDictionary(lang);
  const routes = getRoutes(lang);

  return (
    <main className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      {EDUCATION.map((item, index) => {
        const date = formatDateRange(lang, item.start, item.end);

        return (
          <Section title={item.name[lang]} img={item.img.src} key={index}>
            <div className='flex flex-col gap-4'>
              <p>
                <b>
                  {item.name[lang]} {date}
                </b>
              </p>
              <p>{date}</p>
              <p>{item.description[lang]}</p>
            </div>
            <div className='flex justify-end'>
              <Link href={routes.educationDetail(item.id)}>{dictionary.details}</Link>
            </div>
          </Section>
        );
      })}
    </main>
  );
};
