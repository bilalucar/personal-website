import { Section } from '@components/section';
import { Tag } from '@components/tag';
import type { Locale, Localized } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';

const description: Localized<string> = {
  tr: 'Güncel teknolojileri kullanarak geliştirme yapıyorum ve en basit yöntemle karmaşık problemleri çözmeye çalışıyorum. Güncel teknolojileri deniyorum ve diğer teknolojilerle arasındaki performans ve kullanım farklarıyla ilgileniyorum. Temiz kod yazmayı seviyorum. Bir projenin düzenli yürümesi için Agile yaklaşımlarının uygulanması taraftarıyım.',
  en: 'I build with up-to-date technologies and try to solve complex problems in the simplest way possible. I like trying out new technologies and exploring how they differ from others in performance and usage. I enjoy writing clean code, and I am an advocate of applying Agile practices to keep a project running smoothly.'
};

export const Skill = ({ lang }: { lang: Locale }) => {
  const { home } = getDictionary(lang);

  return (
    <Section title={home.skills}>
      <div>
        <h4 className='text-xl font-semibold mb-2'>Front-end Development</h4>
        <p>{description[lang]}</p>
      </div>

      <div>
        <p className='font-bold mb-2'>{home.skillList}</p>
        <div className='flex flex-wrap gap-2'>
          {[
            'JavaScript',
            'TypeScript',
            'HTML',
            'CSS',
            'Angular',
            'React',
            'NextJS',
            'GraphQL',
            'jQuery',
            'WordPress',
            'PHP',
            'JSP',
            'MySQL',
            'Git'
          ].map((tag) => (
            <Tag key={tag} tag={tag} />
          ))}
        </div>
      </div>

      <div>
        <p className='font-bold mb-2'>{home.software}</p>
        <div className='flex flex-wrap gap-2'>
          {[
            'MacOS',
            'Webstorm',
            'Google Chrome',
            'Postman',
            'Safari',
            'Apple Mail',
            'Notion',
            'Teams',
            'Slack',
            'Telegram',
            'WhatsApp',
            'Youtube Music',
            'Figma',
            'GitHub',
            'GitLab',
            'Zsh'
          ].map((tag) => (
            <Tag key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </Section>
  );
};
