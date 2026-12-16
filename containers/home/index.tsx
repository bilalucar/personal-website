import type { Locale } from '@i18n/config';
import { About } from '@containers/home/about';
import { Contact } from '@containers/home/contact';
import { Skill } from '@containers/home/skill';
import { Projects } from '@containers/home/projects';
import { Articles } from '@containers/home/articles';
import { Experience } from '@containers/home/experience';
import { Intro } from '@containers/home/intro';

export const Home = ({ lang }: { lang: Locale }) => {
  return (
    <main id='main' className='flex flex-col m-5 md:m-10 lg:m-20 gap-20 items-center'>
      <Intro lang={lang} />
      <Experience lang={lang} />
      <Skill lang={lang} />
      <About lang={lang} />
      <Projects lang={lang} />
      <Articles lang={lang} />
      <Contact lang={lang} />
    </main>
  );
};
