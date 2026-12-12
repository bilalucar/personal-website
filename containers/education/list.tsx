import Link from 'next/link';
import { Section } from '@components/section';
import { EDUCATION } from '@constants/education';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { formatDateRange } from '@i18n/date';
import { trackAttributes } from '@lib/analytics/events';

export const EducationList = ({ lang }: { lang: Locale }) => {
  const dictionary = getDictionary(lang);
  const routes = getRoutes(lang);

  return (
    <main id='main' className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      <h1 className='sr-only'>{dictionary.menu.education}</h1>
      {EDUCATION.map((item, index) => {
        const date = formatDateRange(lang, item.start, item.end);

        return (
          <Section title={item.name[lang]} img={item.img.src} priority={index === 0} key={index}>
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
              <Link
                href={routes.educationDetail(item.id)}
                {...trackAttributes('detail_click', {
                  item_type: 'education',
                  item_id: item.id,
                  click_location: 'list'
                })}
              >
                {dictionary.details}
                <span className='sr-only'>: {item.name[lang]}</span>
                <span aria-hidden='true'> &gt;&gt;</span>
              </Link>
            </div>
          </Section>
        );
      })}
    </main>
  );
};
