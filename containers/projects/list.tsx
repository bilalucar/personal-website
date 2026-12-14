import { ProjectCard } from '@components/project/card';
import { Section } from '@components/section';
import { PROJECTS } from '@constants/projects';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';

export const ProjectList = ({ lang }: { lang: Locale }) => (
  <main id='main' className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
    <Section title={getDictionary(lang).menu.projects} level={1}>
      <ul className='flex flex-col gap-6'>
        {PROJECTS.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} lang={lang} headingLevel={2} clickLocation='list' />
          </li>
        ))}
      </ul>
    </Section>
  </main>
);
