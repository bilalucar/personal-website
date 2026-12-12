import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Section } from '@components/section';
import { EDUCATION } from '@constants/education';
import type { Locale } from '@i18n/config';

export const getEducationStaticParams = () => EDUCATION.map(({ id }) => ({ id }));

export const EducationDetail = ({ lang, id }: { lang: Locale; id: string }) => {
  const education = EDUCATION.find((item) => item.id === id);

  if (!education) {
    notFound();
  }

  return (
    <main className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      <Suspense>
        {education.sections.map((section, index) => (
          <Section title={section.name[lang]} img={section.img?.src} key={index}>
            {section.content[lang]}
          </Section>
        ))}
      </Suspense>
    </main>
  );
};
