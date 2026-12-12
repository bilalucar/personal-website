import { Section } from '@components/section';
import Image from 'next/image';
import Link from 'next/link';
import { EXPERIENCES } from '@constants/experience';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { trackAttributes } from '@lib/analytics/events';

export const Experience = ({ lang }: { lang: Locale }) => {
  const routes = getRoutes(lang);

  return (
    <Section title={getDictionary(lang).home.experience}>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-6'>
        {EXPERIENCES.map((item, index) => (
          <Link
            key={index}
            href={routes.experienceDetail(item.id)}
            {...trackAttributes('detail_click', { item_type: 'experience', item_id: item.id, click_location: 'home' })}
          >
            <Image
              src={item.img.src}
              alt={item.img.alt}
              width={1600}
              height={1000}
              sizes='(min-width: 1280px) 229px, (min-width: 768px) 20vw, 50vw'
              className='rounded-lg object-contain w-full h-auto'
            />
          </Link>
        ))}
      </div>
    </Section>
  );
};
