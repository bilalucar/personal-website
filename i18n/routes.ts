import { defaultLocale, Locale, locales } from './config';

type Section = 'projects' | 'experience' | 'education' | 'privacy' | 'cookiePolicy';

const prefixes: Record<Locale, string> = {
  tr: '',
  en: '/en'
};

const sectionSlugs: Record<Locale, Record<Section, string>> = {
  tr: {
    projects: 'projeler',
    experience: 'is-deneyimi',
    education: 'egitim',
    privacy: 'gizlilik',
    cookiePolicy: 'cerez-politikasi'
  },
  en: {
    projects: 'projects',
    experience: 'experience',
    education: 'education',
    privacy: 'privacy',
    cookiePolicy: 'cookie-policy'
  }
};

export const getRoutes = (lang: Locale) => {
  const prefix = prefixes[lang];
  const slugs = sectionSlugs[lang];

  return {
    home: prefix || '/',
    contact: `${prefix || '/'}#contact`,
    projects: `${prefix}/${slugs.projects}`,
    projectDetail: (id: string) => `${prefix}/${slugs.projects}/${id}`,
    experience: `${prefix}/${slugs.experience}`,
    experienceDetail: (id: string) => `${prefix}/${slugs.experience}/${id}`,
    education: `${prefix}/${slugs.education}`,
    educationDetail: (id: string) => `${prefix}/${slugs.education}/${id}`,
    privacy: `${prefix}/${slugs.privacy}`,
    cookiePolicy: `${prefix}/${slugs.cookiePolicy}`
  };
};

export const getLocaleFromPath = (pathname: string): Locale =>
  locales.find(
    (lang) => prefixes[lang] && (pathname === prefixes[lang] || pathname.startsWith(`${prefixes[lang]}/`))
  ) ?? defaultLocale;

/** Returns the equivalent path of `pathname` in the `target` language. */
export const switchLocalePath = (pathname: string, target: Locale): string => {
  const current = getLocaleFromPath(pathname);
  const rest = pathname.slice(prefixes[current].length);
  const [slug, ...tail] = rest.split('/').filter(Boolean);
  const routes = getRoutes(target);

  if (!slug) {
    return routes.home;
  }

  const section = (Object.keys(sectionSlugs[current]) as Section[]).find((key) => sectionSlugs[current][key] === slug);

  if (!section) {
    return routes.home;
  }

  return [routes[section], ...tail].join('/');
};
