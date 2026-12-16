import type { Metadata } from 'next';
import { EDUCATION } from '@constants/education';
import { EXPERIENCES } from '@constants/experience';
import { PROFILE, SITE_URL } from '@constants/profile';
import { defaultLocale, type Locale, type Localized, locales } from './config';
import { formatDateRange } from './date';
import { getDictionary } from './dictionaries';
import { getRoutes } from './routes';

export type Routes = ReturnType<typeof getRoutes>;

/** Picks a page's path from the route table, so the same page can be resolved in every language. */
export type PathOf = (routes: Routes) => string;

const ogLocales: Localized<string> = {
  tr: 'tr_TR',
  en: 'en_US'
};

const titleTemplate = `%s | ${PROFILE.name}`;

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

export const getLocalizedUrls = (pathOf: PathOf) =>
  Object.fromEntries(locales.map((lang) => [lang, absoluteUrl(pathOf(getRoutes(lang)))])) as Localized<string>;

/** hreflang alternates: every language plus `x-default`, which points to the default (Turkish) page. */
export const getLanguageAlternates = (pathOf: PathOf) => {
  const urls = getLocalizedUrls(pathOf);

  return { ...urls, 'x-default': urls[defaultLocale] };
};

/** Shared metadata for a root layout; every page adds its own title, description, canonical and Open Graph. */
export const getLayoutMetadata = (lang: Locale): Metadata => {
  const { seo } = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.homeTitle, template: titleTemplate },
    description: seo.homeDescription,
    manifest: '/manifest.json',
    icons: {
      icon: '/favicon.ico',
      apple: '/favicon-192x192.png'
    }
  };
};

type PageMetadataOptions = {
  lang: Locale;
  path: PathOf;
  /** Page title without the site name; the `%s | Bilal Uçar` template is applied. */
  title?: string;
  /** Full title used as is (the home page). */
  absoluteTitle?: string;
  description: string;
};

export const getPageMetadata = ({ lang, path, title, absoluteTitle, description }: PageMetadataOptions): Metadata => {
  const fullTitle = absoluteTitle ?? titleTemplate.replace('%s', title ?? '');
  const languages = getLanguageAlternates(path);
  const url = languages[lang];

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: url,
      languages
    },
    openGraph: {
      type: 'website',
      siteName: PROFILE.name,
      locale: ogLocales[lang],
      alternateLocale: locales.filter((item) => item !== lang).map((item) => ogLocales[item]),
      url,
      title: fullTitle,
      description
      // No `images`: each page has a generated 1200x630 `opengraph-image.tsx`,
      // and an explicit `images` here would override it. `twitter:image` falls
      // back to the Open Graph image.
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description
    }
  };
};

const formatList = (lang: Locale, items: string[]) =>
  new Intl.ListFormat(lang, { style: 'long', type: 'conjunction' }).format(items);

export const getHomeMetadata = (lang: Locale) => {
  const { seo } = getDictionary(lang);

  return getPageMetadata({
    lang,
    path: (routes) => routes.home,
    absoluteTitle: seo.homeTitle,
    description: seo.homeDescription
  });
};

export const getExperienceListMetadata = (lang: Locale) => {
  const { menu, seo } = getDictionary(lang);

  return getPageMetadata({
    lang,
    path: (routes) => routes.experience,
    title: menu.experience,
    description: seo.experienceDescription(
      formatList(
        lang,
        EXPERIENCES.map((item) => item.companyName)
      )
    )
  });
};

export const getEducationListMetadata = (lang: Locale) => {
  const { menu, seo } = getDictionary(lang);

  return getPageMetadata({
    lang,
    path: (routes) => routes.education,
    title: menu.education,
    description: seo.educationDescription(
      formatList(
        lang,
        EDUCATION.map((item) => item.name[lang])
      )
    )
  });
};

/** The job with no end date. */
export const getCurrentExperience = () => EXPERIENCES.find((item) => !item.end);

/** "Senior Frontend Engineer · Letgo": the role line under the name on the home page and its share image. */
export const getRoleLine = () => [PROFILE.jobTitle, getCurrentExperience()?.companyName].filter(Boolean).join(' · ');

/** "Sr. Front-end Engineer, Full Time" -> "Sr. Front-end Engineer" */
export const getJobTitle = (position: string) => position.split(',')[0].trim();

export const getExperienceDetailMetadata = (lang: Locale, id: string): Metadata => {
  const experience = EXPERIENCES.find((item) => item.id === id);

  if (!experience) {
    return {};
  }

  const date = formatDateRange(lang, experience.start, experience.end);

  return getPageMetadata({
    lang,
    path: (routes) => routes.experienceDetail(id),
    title: `${experience.companyName} - ${getJobTitle(experience.position)}`,
    description: `${experience.companyName}, ${experience.position} (${date}). ${experience.description[lang].trim()}`
  });
};

export const getEducationDetailMetadata = (lang: Locale, id: string): Metadata => {
  const education = EDUCATION.find((item) => item.id === id);

  if (!education) {
    return {};
  }

  const { seo } = getDictionary(lang);
  const name = education.name[lang];
  const date = formatDateRange(lang, education.start, education.end);
  const description = [seo.educationDetailDescription(name, date), education.description[lang].trim()]
    .filter(Boolean)
    .join(' ');

  return getPageMetadata({
    lang,
    path: (routes) => routes.educationDetail(id),
    title: name,
    description
  });
};

export const getPrivacyMetadata = (lang: Locale) => {
  const { legal, seo } = getDictionary(lang);

  return getPageMetadata({
    lang,
    path: (routes) => routes.privacy,
    title: legal.privacyTitle,
    description: seo.privacyDescription
  });
};

export const getCookiePolicyMetadata = (lang: Locale) => {
  const { legal, seo } = getDictionary(lang);

  return getPageMetadata({
    lang,
    path: (routes) => routes.cookiePolicy,
    title: legal.cookiePolicy,
    description: seo.cookiePolicyDescription
  });
};
