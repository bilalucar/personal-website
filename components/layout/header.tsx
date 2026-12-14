import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { NavLink } from '@components/layout/nav-link';
import { type MenuLinkId, trackAttributes } from '@lib/analytics/events';

const linkClassName =
  'inline-block whitespace-nowrap px-2 py-2 sm:p-4 text-white aria-[current=page]:underline underline-offset-4';

export const Header = ({ lang }: { lang: Locale }) => {
  const { menu, a11y } = getDictionary(lang);
  const routes = getRoutes(lang);

  const menuItems: { id: MenuLinkId; text: string; path: string }[] = [
    { id: 'home', text: menu.home, path: routes.home },
    { id: 'projects', text: menu.projects, path: routes.projects },
    { id: 'experience', text: menu.experience, path: routes.experience },
    { id: 'education', text: menu.education, path: routes.education },
    // { id: 'blog', text: 'Blog', path: '/blog' },
    { id: 'contact', text: menu.contact, path: routes.contact }
  ];

  return (
    <header className='bg-[#242526]'>
      <nav aria-label={a11y.mainMenu} className='flex justify-center items-center min-h-[60px] w-full'>
        <ul className='flex flex-wrap items-center justify-center text-background'>
          {menuItems.map((item) => (
            <li key={item.id}>
              <NavLink
                href={item.path}
                className={linkClassName}
                track={trackAttributes('menu_click', {
                  link_id: item.id,
                  link_text: item.text,
                  link_url: item.path,
                  menu_location: 'header'
                })}
              >
                {item.text}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
