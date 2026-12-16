import { EDUCATION } from '@constants/education';
import { EXPERIENCES } from '@constants/experience';
import { KNOWS_ABOUT, PROFILE, SITE_URL } from '@constants/profile';
import type { Locale } from './config';
import { getDictionary } from './dictionaries';
import { absoluteUrl, getCurrentExperience, type PathOf } from './metadata';
import { getRoutes } from './routes';

/** schema.org ProfilePage + Person for the home page. Only public, professional information. */
export const getProfilePageJsonLd = (lang: Locale) => {
  const { seo } = getDictionary(lang);
  const url = absoluteUrl(getRoutes(lang).home);
  const current = getCurrentExperience();

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    name: seo.homeTitle,
    description: seo.homeDescription,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: [PROFILE.alternateName],
      description: seo.personDescription,
      url,
      image: absoluteUrl(PROFILE.image),
      ...(current && {
        jobTitle: PROFILE.jobTitle,
        worksFor: { '@type': 'Organization', name: current.companyName }
      }),
      knowsAbout: KNOWS_ABOUT,
      alumniOf: EDUCATION.map((item) => ({
        '@type': 'CollegeOrUniversity',
        name: item.sections[0].name[lang]
      })),
      sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.medium]
    }
  };
};

type Crumb = { name: string; path: PathOf };

/** schema.org BreadcrumbList starting at the home page of `lang`. */
export const getBreadcrumbJsonLd = (lang: Locale, crumbs: Crumb[]) => {
  const routes = getRoutes(lang);
  const items: Crumb[] = [{ name: getDictionary(lang).menu.home, path: (r) => r.home }, ...crumbs];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path(routes))
    }))
  };
};

export const getExperienceBreadcrumbJsonLd = (lang: Locale, id?: string) => {
  const crumbs: Crumb[] = [{ name: getDictionary(lang).menu.experience, path: (r) => r.experience }];
  const experience = id && EXPERIENCES.find((item) => item.id === id);

  if (experience) {
    crumbs.push({ name: experience.companyName, path: (r) => r.experienceDetail(experience.id) });
  }

  return getBreadcrumbJsonLd(lang, crumbs);
};

export const getEducationBreadcrumbJsonLd = (lang: Locale, id?: string) => {
  const crumbs: Crumb[] = [{ name: getDictionary(lang).menu.education, path: (r) => r.education }];
  const education = id && EDUCATION.find((item) => item.id === id);

  if (education) {
    crumbs.push({ name: education.name[lang], path: (r) => r.educationDetail(education.id) });
  }

  return getBreadcrumbJsonLd(lang, crumbs);
};

export const getPrivacyBreadcrumbJsonLd = (lang: Locale) =>
  getBreadcrumbJsonLd(lang, [{ name: getDictionary(lang).legal.privacyTitle, path: (r) => r.privacy }]);

export const getCookiePolicyBreadcrumbJsonLd = (lang: Locale) =>
  getBreadcrumbJsonLd(lang, [{ name: getDictionary(lang).legal.cookiePolicy, path: (r) => r.cookiePolicy }]);
