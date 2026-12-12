import type { ReactNode } from 'react';
import { Section } from '@components/section';
import type { Locale, Localized } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { trackAttributes } from '@lib/analytics/events';

const emailTrack = trackAttributes('social_click', { platform: 'email', click_location: 'contact' });
const phoneTrack = trackAttributes('social_click', { platform: 'phone', click_location: 'contact' });

const content: Localized<ReactNode> = {
  tr: (
    <>
      <p>
        Sizlerle iletişim halinde olmayı, projelerinize katkı sağlamayı ve işbirliği yapmayı çok önemsiyorum. Aşağıdaki
        kanalları kullanarak projeleriniz hakkında bilgi alabilir, fikirlerinizi paylaşabilir veya işbirliği önerisinde
        bulunabilirsiniz.
      </p>
      <p>
        <a href='mailto:ucarbilal@outlook.com' {...emailTrack}>
          ucarbilal@outlook.com
        </a>
      </p>
      <p>
        <a href='tel:+905398651530' className='bold' {...phoneTrack}>
          +90 539 865 1530
        </a>
      </p>
      <p>Mezitli/MERSİN</p>
    </>
  ),
  en: (
    <>
      <p>
        I really value staying in touch, contributing to your projects and collaborating. You can use the channels below
        to tell me about your projects, share your ideas or propose a collaboration.
      </p>
      <p>
        <a href='mailto:ucarbilal@outlook.com' {...emailTrack}>
          ucarbilal@outlook.com
        </a>
      </p>
      <p>
        <a href='tel:+905398651530' className='bold' {...phoneTrack}>
          +90 539 865 1530
        </a>
      </p>
      <p>Mezitli, Mersin, Türkiye</p>
    </>
  )
};

export const Contact = ({ lang }: { lang: Locale }) => {
  return (
    <Section title={getDictionary(lang).home.contact} id='contact'>
      {content[lang]}
    </Section>
  );
};
