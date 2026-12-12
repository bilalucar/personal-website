import type { Dictionary } from './tr';

export const en: Dictionary = {
  menu: {
    home: 'Home',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact'
  },
  languageSwitcher: {
    label: 'TR',
    title: 'Türkçe'
  },
  home: {
    experience: 'Experience',
    skills: 'Skills',
    skillList: 'Skills',
    software: 'Tools I Use',
    about: 'About Me',
    contact: 'Contact'
  },
  details: 'Details',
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
    rights: 'All rights reserved.'
  },
  seo: {
    homeTitle: 'Bilal Uçar - Front-end Developer | JavaScript | Angular',
    homeDescription:
      'I work with technologies such as Angular, React, JavaScript, SCSS, Ionic and Firebase, and I keep improving myself in front-end development.',
    experienceDescription: (companies: string) =>
      `Bilal Uçar's work experience at ${companies}: positions, dates and technologies used.`,
    educationDescription: (schools: string) => `Bilal Uçar's education: ${schools}.`,
    educationDetailDescription: (name: string, date: string) => `Bilal Uçar's education: ${name} (${date}).`
  }
};
