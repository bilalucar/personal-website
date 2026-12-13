import type { Metadata } from 'next';
import { type Project, PROJECTS } from '@constants/projects';
import { PROFILE, SITE_URL } from '@constants/profile';
import type { Locale } from './config';
import { getDictionary } from './dictionaries';
import { absoluteUrl, getPageMetadata, type Routes } from './metadata';
import { getRoutes } from './routes';
import { getBreadcrumbJsonLd } from './structured-data';

export const getProject = (id: string) => PROJECTS.find((item) => item.id === id);

export const getProjectStaticParams = () => PROJECTS.map(({ id }) => ({ id }));

/** "2026-12-02" -> "Aralık 2026" / "December 2026" */
export const formatReleaseDate = (lang: Locale, date: string) =>
  new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

export const getProjectListMetadata = (lang: Locale): Metadata => {
  const { menu, seo } = getDictionary(lang);
  const names = new Intl.ListFormat(lang, { style: 'long', type: 'conjunction' }).format(
    PROJECTS.map((item) => item.name)
  );

  return getPageMetadata({
    lang,
    path: (routes) => routes.projects,
    title: menu.projects,
    description: seo.projectsDescription(names)
  });
};

export const getProjectDetailMetadata = (lang: Locale, id: string): Metadata => {
  const project = getProject(id);

  if (!project) {
    return {};
  }

  return getPageMetadata({
    lang,
    path: (routes) => routes.projectDetail(id),
    title: `${project.name} - ${project.platform.label}`,
    description: `${project.name}: ${project.summary[lang]} ${getDictionary(lang).projects.openSource}, ${project.license.id}.`
  });
};

export const getProjectBreadcrumbJsonLd = (lang: Locale, id?: string) => {
  const project = id ? getProject(id) : undefined;

  return getBreadcrumbJsonLd(lang, [
    { name: getDictionary(lang).menu.projects, path: (r) => r.projects },
    ...(project ? [{ name: project.name, path: (r: Routes) => r.projectDetail(project.id) }] : [])
  ]);
};

/**
 * schema.org SoftwareApplication for a project page, with its source code as a
 * linked SoftwareSourceCode. Only facts from the project data: no ratings or reviews.
 */
export const getSoftwareApplicationJsonLd = (lang: Locale, project: Project) => {
  const url = absoluteUrl(getRoutes(lang).projectDetail(project.id));
  const appId = `${absoluteUrl(getRoutes('tr').projectDetail(project.id))}#app`;
  const author = { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: PROFILE.name, url: absoluteUrl('/') };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': appId,
        name: project.name,
        description: project.description[lang],
        url,
        inLanguage: lang,
        image: absoluteUrl(project.icon.src),
        screenshot: project.screenshots.map((item) => absoluteUrl(item.src)),
        operatingSystem: project.platform.operatingSystem,
        applicationCategory: project.platform.applicationCategory,
        softwareVersion: project.release.version,
        datePublished: project.release.date,
        downloadUrl: project.links.download,
        license: project.license.url,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author,
        sameAs: [project.links.source]
      },
      {
        '@type': 'SoftwareSourceCode',
        name: project.name,
        codeRepository: project.links.source,
        programmingLanguage: project.programmingLanguage,
        license: project.license.url,
        author,
        targetProduct: { '@id': appId }
      }
    ]
  };
};
