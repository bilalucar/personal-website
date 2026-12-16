import Link from 'next/link';
import { ExternalLink } from '@components/link/external-link';
import { LanguageSwitcher } from '@components/layout/language-switcher';
import { CookiePreferencesButton } from '@components/consent/cookie-preferences-button';
import { PROFILE } from '@constants/profile';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';
import { trackAttributes } from '@lib/analytics/events';

export const Footer = ({ lang }: { lang: Locale }) => {
  const { footer, legal } = getDictionary(lang);
  const { home, privacy, cookiePolicy } = getRoutes(lang);

  return (
    <footer className='px-6 py-4'>
      <div className='flex flex-col md:flex-row justify-between items-center'>
        <div className='mb-2 md:mb-0 text-center md:text-left'>
          <ExternalLink
            href='https://api.whatsapp.com/send/?phone=905398651530&type=phone_number&app_absent=0'
            lang={lang}
            rel='nofollow noopener noreferrer'
            track={trackAttributes('social_click', { platform: 'whatsapp', click_location: 'footer' })}
          >
            WhatsApp
          </ExternalLink>
          <span className='mx-2' aria-hidden='true'>
            •
          </span>
          <ExternalLink
            href={PROFILE.github}
            lang={lang}
            rel='me noopener noreferrer'
            track={trackAttributes('social_click', { platform: 'github', click_location: 'footer' })}
          >
            GitHub
          </ExternalLink>
          <span className='mx-2' aria-hidden='true'>
            •
          </span>
          <ExternalLink
            href={PROFILE.linkedin}
            lang={lang}
            rel='me noopener noreferrer'
            track={trackAttributes('social_click', { platform: 'linkedin', click_location: 'footer' })}
          >
            LinkedIn
          </ExternalLink>
          <span className='mx-2' aria-hidden='true'>
            •
          </span>
          <ExternalLink
            href={PROFILE.medium}
            lang={lang}
            rel='me noopener noreferrer'
            track={trackAttributes('social_click', { platform: 'medium', click_location: 'footer' })}
          >
            Medium
          </ExternalLink>
        </div>

        <LanguageSwitcher lang={lang} className='mb-2 md:mb-0' />

        <div className='text-center md:text-right'>
          © {new Date().getFullYear()}{' '}
          <Link href={home} {...trackAttributes('footer_click', { link_id: 'home', link_url: home })}>
            Bilal Uçar
          </Link>
          . {footer.rights}
        </div>
      </div>

      <nav aria-label={footer.legal} className='mt-2 text-center text-sm'>
        <ul className='flex flex-wrap items-center justify-center gap-x-2 gap-y-1'>
          <li>
            <Link href={privacy} {...trackAttributes('footer_click', { link_id: 'privacy', link_url: privacy })}>
              {legal.privacy}
            </Link>
          </li>
          <li aria-hidden='true'>·</li>
          <li>
            <Link
              href={cookiePolicy}
              {...trackAttributes('footer_click', { link_id: 'cookie_policy', link_url: cookiePolicy })}
            >
              {legal.cookiePolicy}
            </Link>
          </li>
          <li aria-hidden='true'>·</li>
          <li>
            <CookiePreferencesButton>{legal.cookiePreferences}</CookiePreferencesButton>
          </li>
        </ul>
      </nav>
    </footer>
  );
};
