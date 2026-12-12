import type { Metadata } from 'next';
import type { Locale, Localized } from './config';

const titles: Localized<string> = {
  tr: 'Bilal Uçar - Front-end Developer | JavaScript | Angular',
  en: 'Bilal Uçar - Front-end Developer | JavaScript | Angular'
};

const descriptions: Localized<string> = {
  tr: 'Angular, React, JavaScript, SCSS, Ionic, Firebase gibi teknolojileri kullanıyorum. Front-end alanında kendimi geliştirmeye çalışıyorum.',
  en: 'I work with technologies such as Angular, React, JavaScript, SCSS, Ionic and Firebase, and I keep improving myself in front-end development.'
};

const image = 'https://bilalucar.com/images/logo.jpg';

export const getMetadata = (lang: Locale): Metadata => {
  const title = titles[lang];
  const description = descriptions[lang];

  return {
    title,
    description,
    manifest: '/manifest.json',
    icons: {
      icon: '/favicon.ico',
      apple: '/favicon-192x192.png'
    },
    robots: 'follow, index',
    metadataBase: new URL('https://bilalucar.com'),
    openGraph: {
      siteName: title,
      description,
      title,
      images: image
    },
    twitter: {
      card: 'summary_large_image',
      site: title,
      description,
      title,
      images: image
    }
  };
};
