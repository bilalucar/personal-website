import type { Dictionary } from './tr';

export const en: Dictionary = {
  menu: {
    home: 'Home',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact'
  },
  languageSwitcher: {
    label: 'Language'
  },
  home: {
    projects: 'Projects',
    experience: 'Experience',
    skills: 'Skills',
    skillList: 'Skills',
    software: 'Tools I Use',
    about: 'About Me',
    contact: 'Contact'
  },
  details: 'Details',
  projects: {
    features: 'Features',
    technologies: 'Technologies',
    install: 'Installation',
    screenshots: 'Screenshots',
    released: 'Released',
    platform: 'Platform',
    version: 'Version',
    license: 'License',
    download: 'Download for macOS',
    source: 'View on GitHub',
    openSource: 'Free and open source'
  },
  a11y: {
    skipToContent: 'Skip to content',
    newTab: '(opens in a new tab)',
    mainMenu: 'Main menu'
  },
  present: 'Present',
  notFound: {
    message: 'Page not found.',
    backHome: 'Back to home page'
  },
  footer: {
    rights: 'All rights reserved.',
    legal: 'Legal links'
  },
  consent: {
    title: 'Cookies',
    description:
      'With your permission, I use Google Analytics cookies to understand how the site is used. No ads; these cookies are not loaded unless you accept.',
    policyLink: 'Cookie policy',
    accept: 'Accept',
    reject: 'Reject',
    close: 'Close',
    current: 'Your current choice:',
    currentGranted: 'Accepted.',
    currentDenied: 'Rejected.'
  },
  legal: {
    privacy: 'Privacy',
    privacyTitle: 'Privacy Notice',
    cookiePolicy: 'Cookie Policy',
    cookiePreferences: 'Cookie preferences',
    lastUpdated: 'Last updated:'
  },
  seo: {
    /** Shown under the name on the home page's share image. */
    role: 'Front-end Developer',
    homeTitle: 'Bilal Uçar - Front-end Developer | JavaScript | Angular',
    homeDescription:
      'I work with technologies such as Angular, React, JavaScript, SCSS, Ionic and Firebase, and I keep improving myself in front-end development.',
    experienceDescription: (companies: string) =>
      `Bilal Uçar's work experience at ${companies}: positions, dates and technologies used.`,
    projectsDescription: (projects: string) =>
      `Open source projects built by Bilal Uçar: ${projects}. Features, technologies and download links.`,
    educationDescription: (schools: string) => `Bilal Uçar's education: ${schools}.`,
    educationDetailDescription: (name: string, date: string) => `Bilal Uçar's education: ${name} (${date}).`,
    privacyDescription:
      'Which personal data bilalucar.com processes, why and on what legal basis, and your rights under KVKK and the GDPR.',
    cookiePolicyDescription:
      'Which cookies bilalucar.com uses, how long they are kept and how to change your cookie preferences.'
  }
};
