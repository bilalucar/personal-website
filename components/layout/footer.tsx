import Link from 'next/link';
import { ExternalLink } from '@components/link/external-link';
import { LanguageSwitcher } from '@components/layout/language-switcher';
import { PROFILE } from '@constants/profile';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';

export const Footer = ({ lang }: { lang: Locale }) => {
  const { footer } = getDictionary(lang);

  return (
    <footer className='flex flex-col md:flex-row justify-between items-center px-6 py-4'>
      <div className='mb-2 md:mb-0 text-center md:text-left'>
        <ExternalLink
          href='https://api.whatsapp.com/send/?phone=905398651530&type=phone_number&app_absent=0'
          lang={lang}
          rel='nofollow noopener noreferrer'
        >
          WhatsApp
        </ExternalLink>
        <span className='mx-2' aria-hidden='true'>
          •
        </span>
        <ExternalLink href={PROFILE.github} lang={lang} rel='me noopener noreferrer'>
          GitHub
        </ExternalLink>
        <span className='mx-2' aria-hidden='true'>
          •
        </span>
        <ExternalLink href={PROFILE.linkedin} lang={lang} rel='me noopener noreferrer'>
          LinkedIn
        </ExternalLink>
      </div>

      <LanguageSwitcher lang={lang} className='mb-2 md:mb-0' />

      <div className='text-center md:text-right'>
        © {new Date().getFullYear()} <Link href={getRoutes(lang).home}>Bilal Uçar</Link>. {footer.rights}
      </div>
    </footer>
  );
};
