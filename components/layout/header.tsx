import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { LanguageSwitcher } from '@components/layout/language-switcher';
import { NavLink } from '@components/layout/nav-link';

const linkClassName =
  'inline-block whitespace-nowrap px-2 py-2 sm:p-4 text-white aria-[current=page]:underline underline-offset-4';

export const Header = ({ lang }: { lang: Locale }) => {
  const { menu, a11y } = getDictionary(lang);
  const routes = getRoutes(lang);

  const menuItems = [
    { text: menu.home, path: routes.home },
    { text: menu.experience, path: routes.experience },
    { text: menu.education, path: routes.education },
    // { text: 'Blog', path: '/blog' },
    { text: menu.contact, path: routes.contact }
  ];

  return (
    <header className='bg-[#242526]'>
      <nav aria-label={a11y.mainMenu} className='flex justify-center items-center min-h-[60px] w-full'>
        <ul className='flex flex-wrap items-center justify-center text-background'>
          {menuItems.map((item, index) => (
            <li key={index}>
              <NavLink href={item.path} className={linkClassName}>
                {item.text}
              </NavLink>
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
