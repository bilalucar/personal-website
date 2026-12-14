import type { MetadataRoute } from 'next';
import { EDUCATION } from '@constants/education';
import { PROJECTS } from '@constants/projects';
import { EXPERIENCES } from '@constants/experience';
import { locales } from '@i18n/config';
import { getLanguageAlternates, type PathOf } from '@i18n/metadata';

const pages: PathOf[] = [
  (routes) => routes.home,
  (routes) => routes.projects,
  ...PROJECTS.map(
    ({ id }): PathOf =>
      (routes) =>
        routes.projectDetail(id)
  ),
  (routes) => routes.experience,
  ...EXPERIENCES.map(
    ({ id }): PathOf =>
      (routes) =>
        routes.experienceDetail(id)
  ),
  (routes) => routes.education,
  ...EDUCATION.map(
    ({ id }): PathOf =>
      (routes) =>
        routes.educationDetail(id)
  ),
  (routes) => routes.privacy,
  (routes) => routes.cookiePolicy
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) => {
    const languages = getLanguageAlternates(path);

    return locales.map((lang) => ({
      url: languages[lang],
      alternates: { languages }
    }));
  });
}
