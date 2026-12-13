import Image from 'next/image';
import Link from 'next/link';
import { TagList } from '@components/tag';
import type { Project } from '@constants/projects';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { trackAttributes } from '@lib/analytics/events';

type Props = {
  project: Project;
  lang: Locale;
  /** The card title sits under the section heading: h3 on the home page, h2 on the list page. */
  headingLevel: 2 | 3;
  clickLocation: 'home' | 'list';
};

/** A featured project: icon, name, one sentence, technologies and a link to the detail page. */
export const ProjectCard = ({ project, lang, headingLevel, clickLocation }: Props) => {
  const dictionary = getDictionary(lang);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className='flex flex-col sm:flex-row gap-5 rounded-xl border border-foreground/20 p-5 sm:p-6'>
      <Image
        src={project.icon.src}
        alt=''
        width={96}
        height={96}
        sizes='96px'
        className='w-16 h-16 sm:w-24 sm:h-24 shrink-0'
      />
      <div className='flex flex-col gap-3 min-w-0'>
        <Heading className='text-xl font-bold'>{project.name}</Heading>
        <p className='text-sm opacity-80'>
          {project.platform.label} · v{project.release.version} · {project.license.id}
        </p>
        <p>{project.summary[lang]}</p>
        <TagList tags={project.technologies} />
        <div className='flex justify-end'>
          <Link
            href={getRoutes(lang).projectDetail(project.id)}
            {...trackAttributes('detail_click', {
              item_type: 'project',
              item_id: project.id,
              click_location: clickLocation
            })}
          >
            {dictionary.details}
            <span className='sr-only'>: {project.name}</span>
            <span aria-hidden='true'> &gt;&gt;</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
