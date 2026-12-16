import { EDUCATION } from '@constants/education';
import { EXPERIENCES } from '@constants/experience';
import { PROFILE } from '@constants/profile';
import { PROJECTS } from '@constants/projects';
import type { OgImageContent } from '@lib/og/image';
import type { Locale } from './config';
import { getDictionary } from './dictionaries';
import { getJobTitle, getRoleLine } from './metadata';

/** Text of each page's generated share image (see `opengraph-image.tsx` files). */

const upper = (lang: Locale, text: string) => text.toLocaleUpperCase(lang);

// The role line is the same in every language.
export const getHomeOgImage = (): OgImageContent => ({
  title: PROFILE.name,
  subtitle: getRoleLine()
});

export const getProjectListOgImage = (lang: Locale): OgImageContent => ({
  title: getDictionary(lang).menu.projects
});

export const getProjectDetailOgImage = (lang: Locale, id: string): OgImageContent => {
  const { menu } = getDictionary(lang);
  const project = PROJECTS.find((item) => item.id === id);

  return project
    ? {
        eyebrow: upper(lang, menu.projects),
        title: project.name,
        subtitle: `${project.tagline[lang]} · ${project.platform.label}`
      }
    : { title: menu.projects };
};

export const getExperienceListOgImage = (lang: Locale): OgImageContent => ({
  title: getDictionary(lang).menu.experience
});

export const getEducationListOgImage = (lang: Locale): OgImageContent => ({
  title: getDictionary(lang).menu.education
});

export const getExperienceDetailOgImage = (lang: Locale, id: string): OgImageContent => {
  const { menu } = getDictionary(lang);
  const experience = EXPERIENCES.find((item) => item.id === id);

  return experience
    ? {
        eyebrow: upper(lang, menu.experience),
        title: experience.companyName,
        subtitle: getJobTitle(experience.position)
      }
    : { title: menu.experience };
};

export const getEducationDetailOgImage = (lang: Locale, id: string): OgImageContent => {
  const { menu } = getDictionary(lang);
  const education = EDUCATION.find((item) => item.id === id);

  return education ? { eyebrow: upper(lang, menu.education), title: education.name[lang] } : { title: menu.education };
};

export const getPrivacyOgImage = (lang: Locale): OgImageContent => ({
  title: getDictionary(lang).legal.privacyTitle
});

export const getCookiePolicyOgImage = (lang: Locale): OgImageContent => ({
  title: getDictionary(lang).legal.cookiePolicy
});

/** Alt text of a page's share image: "Bilal Uçar – İş Deneyimi". */
export const getOgImageAlt = ({ title, subtitle }: OgImageContent) =>
  title === PROFILE.name ? [title, subtitle].filter(Boolean).join(' – ') : `${PROFILE.name} – ${title}`;
