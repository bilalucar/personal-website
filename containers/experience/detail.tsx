import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Section } from '@components/section';
import { Tag } from '@components/tag';
import { EXPERIENCES } from '@constants/experience';
import type { Locale } from '@i18n/config';

export const getExperienceStaticParams = () => EXPERIENCES.map(({ id }) => ({ id }));

export const ExperienceDetail = ({ lang, id }: { lang: Locale; id: string }) => {
  const experience = EXPERIENCES.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  return (
    <main className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      <Suspense>
        {experience.sections.map((section, index) => (
          <Section title={section.companyName} img={section.img.src} key={index}>
            {section.content[lang]}
          </Section>
        ))}

        <Section title=''>
          <div className='flex flex-wrap gap-2'>
            {experience.skills.map((skill) => {
              const tag = typeof skill === 'string' ? skill : skill[lang];

              return <Tag key={tag} tag={tag} />;
            })}
          </div>
        </Section>
      </Suspense>
    </main>
  );
};
