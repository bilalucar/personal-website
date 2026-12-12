import { notFound } from 'next/navigation';
import { Section } from '@components/section';
import { TagList } from '@components/tag';
import { EXPERIENCES } from '@constants/experience';
import type { Locale } from '@i18n/config';

export const getExperienceStaticParams = () => EXPERIENCES.map(({ id }) => ({ id }));

export const ExperienceDetail = ({ lang, id }: { lang: Locale; id: string }) => {
  const experience = EXPERIENCES.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  return (
    <main id='main' className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      {experience.sections.map((section, index) => (
        <Section
          title={section.companyName}
          img={section.img.src}
          level={index === 0 ? 1 : 2}
          priority={index === 0}
          key={index}
        >
          {section.content[lang]}
        </Section>
      ))}

      <Section title=''>
        {experience.skills.length > 0 && (
          <TagList tags={experience.skills.map((skill) => (typeof skill === 'string' ? skill : skill[lang]))} />
        )}
      </Section>
    </main>
  );
};
