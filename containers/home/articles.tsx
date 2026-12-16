import { ExternalLink } from '@components/link/external-link';
import { Section } from '@components/section';
import { ARTICLES } from '@constants/articles';
import { PROFILE } from '@constants/profile';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { trackAttributes } from '@lib/analytics/events';

const formatDate = (lang: Locale, date: string) =>
  new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

/** Articles on Medium, linked out. Renders nothing while the list is empty. */
export const Articles = ({ lang }: { lang: Locale }) => {
  const dictionary = getDictionary(lang);

  if (!ARTICLES.length) {
    return null;
  }

  return (
    <Section title={dictionary.home.articles}>
      <ul className='flex flex-col gap-4'>
        {ARTICLES.map((article) => (
          <li key={article.id}>
            <h3 className='text-lg font-bold'>
              <ExternalLink
                href={article.url}
                lang={lang}
                hrefLang={article.lang}
                track={trackAttributes('article_click', {
                  item_id: article.id,
                  link_url: article.url,
                  click_location: 'home'
                })}
              >
                <span lang={article.lang === lang ? undefined : article.lang}>{article.title}</span>
              </ExternalLink>
            </h3>
            <p className='text-sm opacity-80'>
              {['Medium', article.publication].filter(Boolean).join(' · ')} ·{' '}
              <time dateTime={article.published}>{formatDate(lang, article.published)}</time>
              {article.lang !== lang && ` · ${dictionary.articles.languages[article.lang]}`}
            </p>
          </li>
        ))}
      </ul>
      <p>
        <ExternalLink
          href={PROFILE.medium}
          lang={lang}
          rel='me noopener noreferrer'
          track={trackAttributes('social_click', { platform: 'medium', click_location: 'articles' })}
        >
          {dictionary.articles.allOnMedium}
        </ExternalLink>
      </p>
    </Section>
  );
};
