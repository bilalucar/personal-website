import { ProjectCard } from '@components/project/card';
import { Section } from '@components/section';
import { PROJECTS } from '@constants/projects';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';

export const Projects = ({ lang }: { lang: Locale }) => (
  <Section title={getDictionary(lang).home.projects}>
    <ul className='flex flex-col gap-6'>
      {PROJECTS.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} lang={lang} headingLevel={3} clickLocation='home' />
        </li>
      ))}
    </ul>
  </Section>
);
