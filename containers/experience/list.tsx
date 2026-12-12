import Link from 'next/link';
import { Section } from '@components/section';
import { EXPERIENCES } from '@constants/experience';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { formatDateRange } from '@i18n/date';

export const ExperienceList = ({ lang }: { lang: Locale }) => {
  const dictionary = getDictionary(lang);
  const routes = getRoutes(lang);

  return (
    <main className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      {EXPERIENCES.map((item, index) => {
        const date = formatDateRange(lang, item.start, item.end);

        return (
          <Section title={item.companyName} img={item.img.src} key={index}>
            <div className='flex flex-col gap-4'>
              <p>
                <b>
                  {item.position} {date}
                </b>
              </p>
              <p>{date}</p>
              <p>{item.description[lang]}</p>
            </div>
            <div className='flex justify-end'>
              <Link href={routes.experienceDetail(item.id)}>{dictionary.details}</Link>
            </div>
          </Section>
        );
      })}
    </main>
  );
};
