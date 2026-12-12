import { Section } from '@components/section';
import Link from 'next/link';
import { EXPERIENCES } from '@constants/experience';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';

export const Experience = ({ lang }: { lang: Locale }) => {
  const routes = getRoutes(lang);

  return (
    <Section title={getDictionary(lang).home.experience}>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-6'>
        {EXPERIENCES.map((item, index) => (
          <Link key={index} href={routes.experienceDetail(item.id)}>
            <img src={item.img.src} alt={item.img.alt} className='rounded-lg object-contain w-full' />
          </Link>
        ))}
      </div>
    </Section>
  );
};
