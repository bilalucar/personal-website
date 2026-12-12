import { Section } from '@components/section';
import { TagList } from '@components/tag';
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
        <h3 className='text-xl font-semibold mb-2'>Front-end Development</h3>
        <p>{description[lang]}</p>
      </div>

      <div>
        <h3 className='font-bold mb-2'>{home.skillList}</h3>
        <TagList
          tags={[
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
          ]}
        />
      </div>

      <div>
        <h3 className='font-bold mb-2'>{home.software}</h3>
        <TagList
          tags={[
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
          ]}
        />
      </div>
    </Section>
  );
};
