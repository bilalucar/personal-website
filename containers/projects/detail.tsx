import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ExternalLink } from '@components/link/external-link';
import { TagList } from '@components/tag';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { formatReleaseDate, getProject } from '@i18n/projects';
import { trackAttributes } from '@lib/analytics/events';

const buttonClassName =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold text-center w-full sm:w-auto';

export const ProjectDetail = ({ lang, id }: { lang: Locale; id: string }) => {
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  const { projects: t } = getDictionary(lang);
  const links = [
    {
      id: 'download' as const,
      href: project.links.download,
      text: t.download,
      className: `${buttonClassName} bg-foreground text-background`
    },
    {
      id: 'source' as const,
      href: project.links.source,
      text: t.source,
      className: `${buttonClassName} border border-foreground`
    }
  ];

  return (
    <main id='main' className='flex flex-col m-5 md:m-10 lg:m-20 items-center'>
      <div className='w-full max-w-4xl mx-auto flex flex-col gap-12'>
        <header className='flex flex-col gap-6'>
          <div className='flex items-center gap-4 sm:gap-6'>
            <Image
              src={project.icon.src}
              alt={project.icon.alt[lang]}
              width={96}
              height={96}
              sizes='96px'
              priority
              className='w-16 h-16 sm:w-24 sm:h-24 shrink-0'
            />
            <div className='min-w-0'>
              <h1 className='text-3xl font-bold'>{project.name}</h1>
              <p className='opacity-80'>{t.openSource}</p>
            </div>
          </div>
          <p className='text-lg'>{project.summary[lang]}</p>
          <p>{project.description[lang]}</p>
          <dl className='grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm'>
            {[
              [t.platform, project.platform.label],
              [t.version, `v${project.release.version}`],
              [t.released, formatReleaseDate(lang, project.release.date)],
              [t.license, project.license.id]
            ].map(([term, value]) => (
              <div key={term}>
                <dt className='opacity-80'>{term}</dt>
                <dd className='font-semibold'>{value}</dd>
              </div>
            ))}
          </dl>
          <div className='flex flex-col sm:flex-row gap-3'>
            {links.map((link) => (
              <ExternalLink
                key={link.id}
                href={link.href}
                lang={lang}
                className={link.className}
                track={trackAttributes('project_link_click', {
                  link_id: link.id,
                  item_id: project.id,
                  link_url: link.href
                })}
              >
                {link.text}
                <span aria-hidden='true'>↗</span>
              </ExternalLink>
            ))}
          </div>
        </header>

        {project.screenshots.map((image) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt[lang]}
            width={image.width}
            height={image.height}
            sizes='(min-width: 960px) 896px, 100vw'
            className='w-full h-auto rounded-xl border border-foreground/20'
          />
        ))}

        <section className='flex flex-col gap-4' aria-labelledby='project-about'>
          <h2 id='project-about' className='text-2xl font-bold'>
            {t.features}
          </h2>
          <ul className='list-disc pl-5 space-y-2'>
            {project.features[lang].map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section className='flex flex-col gap-4' aria-labelledby='project-technologies'>
          <h2 id='project-technologies' className='text-2xl font-bold'>
            {t.technologies}
          </h2>
          <TagList tags={project.technologies} />
        </section>

        <section className='flex flex-col gap-4' aria-labelledby='project-install'>
          <h2 id='project-install' className='text-2xl font-bold'>
            {t.install}
          </h2>
          <p>{project.installNote[lang]}</p>
        </section>
      </div>
    </main>
  );
};
