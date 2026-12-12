import Link from 'next/link';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { LanguageSwitcher } from '@components/layout/language-switcher';

const linkClassName = 'inline-block px-2 py-2 sm:p-4 text-white';

export const Header = ({ lang }: { lang: Locale }) => {
  const { menu } = getDictionary(lang);
  const routes = getRoutes(lang);

  const menuItems = [
    { text: menu.home, path: routes.home },
    { text: menu.experience, path: routes.experience },
    { text: menu.education, path: routes.education },
    // { text: 'Blog', path: '/blog' },
    { text: menu.cv, path: '/files/bilal-ucar-cv.pdf' },
    { text: menu.contact, path: routes.contact }
  ];

  return (
    <header className='bg-[#242526]'>
      <nav className='flex justify-center items-center min-h-[60px] w-full'>
        <ul className='flex flex-wrap items-center justify-center text-background'>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.path}
                className={linkClassName}
                target={item.path.endsWith('.pdf') ? '_blank' : '_self'}
                rel={item.path.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
              >
                {item.text}
              </Link>
            </li>
          ))}
          <li>
            <LanguageSwitcher lang={lang} className={linkClassName} />
          </li>
        </ul>
      </nav>
    </header>
  );
};
