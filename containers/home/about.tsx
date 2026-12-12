import type { ReactNode } from 'react';
import { ExternalLink } from '@components/link/external-link';
import { Section } from '@components/section';
import type { Locale, Localized } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { trackAttributes } from '@lib/analytics/events';

const webmasterKitchenTrack = trackAttributes('social_click', {
  platform: 'webmaster_kitchen',
  click_location: 'about'
});

const content: Localized<ReactNode> = {
  tr: (
    <>
      <p>
        İlkokul&apos;da babamın eve bilgisayar almasıyla birlikte büyüklerin her bayram sorduğu o standart soru olan
        &#34;Büyüyünce ne olmak istiyorsun?&#34; sorusuna yanıt bulmuştum. Bilgisayar başında saatlerce vakit geçirip
        sıkılmadan ücretsiz web siteleri açıp hazır HTML kodlarını yapıştırarak kendimce web sitesi tasarlıyordum.
      </p>

      <p>
        Lisede biraz daha ilerletip WordPress, Blogger gibi platformlarla çalıştım. HTML, CSS, JavaScript ve PHP ile
        hazır tasarımlar ve kodlar üzerinden değişiklikler yaparak öğrenmeye devam ettim.
      </p>

      <p>
        Üniversiteyi Süleyman Demirel Üniversitesi, Bilgisayar Mühendisliği bölümünde okudum. Burada farklı programlama
        dilleri ve teknolojilerle çalıştım. Üniversite okurken sektörle alakalı farklı eğitimlere ve etkinliklere
        katılmaya özen gösterdim.
      </p>

      <p>
        Üniversiteye devam ederken Isparta&apos;da TEKNOVOL adında bir dijital ajansta part-time olarak çalıştım.
        TEKNOVOL&apos;de WordPress başta olmak üzere HTML, CSS, JS, SEO alanlarında çalıştım. Çalışmalarımdan
        öğrendiklerimi bu ajansın bir projesi olan{' '}
        <ExternalLink href='https://webmaster.kitchen/author/bilal' lang='tr' track={webmasterKitchenTrack}>
          webmaster.kitchen
        </ExternalLink>{' '}
        &apos;de makale olarak yazdım. Web ile ilgili konularda aylık toplantıların yapıldığı, yeni teknolojilerin
        konuşulduğu Webmaster Meetup&apos;lar düzenledik. Aktif olarak organizatör görevi üstlendim.
      </p>

      <p>
        Üniversite bittikten sonra staj yaptığım yer olan Testinium&apos;da çalışmaya başladım. Angular, React, Webpack,
        SCSS, ES6 gibi teknolojilerle çalıştım. Testinium, Loadium, Oobeya gibi SaaS ürünlerinin geliştirilmesinde etkin
        rol oynadım.
      </p>

      <p>
        Testinium&apos;da yaklaşık 2 yıl çalıştıktan sonra GittiGidiyor ile e-ticaret sektörüne geçtim.
        GittiGidiyor&apos;da Next.js, React, GraphQL, Styled Components, Jest, Storybook gibi teknolojilerle tanıştım.
        Bunun dışında Docker, Kubernetes gibi konularda temel bilgi sahibi oldum.
      </p>

      <p>
        Ardından sahibinden.com&apos;da Sr. Front-end Developer rolünde çalıştım. Ödeme takımı projeleri başta olmak
        üzere farklı takımların projelerine destek sağladım. Özellikle ödeme süreçlerinin geliştirilmesi ve
        güçlendirilmesi üzerine çalıştım. Ödeme takımında, bir dizi ödeme sayfasında Masterpass entegrasyonlarını
        başarıyla gerçekleştirdim. Ayrıca, Sanal Pos, İyzico, Asseco gibi önemli ödeme entegrasyonları konusunda derin
        bir uzmanlık kazandım.
      </p>

      <p>Şu an Letgo&apos;da Sr. Front-end Engineer rolünde çalışıyorum.</p>
    </>
  ),
  en: (
    <>
      <p>
        When my father bought a computer for our home while I was in primary school, I found my answer to the standard
        question adults asked at every holiday: &#34;What do you want to be when you grow up?&#34; I spent hours at the
        computer without ever getting bored, setting up free websites and pasting in ready-made HTML code to design
        websites of my own.
      </p>

      <p>
        In high school I took it a step further and worked with platforms such as WordPress and Blogger. I kept learning
        by modifying ready-made designs and code with HTML, CSS, JavaScript and PHP.
      </p>

      <p>
        I studied Computer Engineering at Süleyman Demirel University, where I worked with a variety of programming
        languages and technologies. During university, I made a point of attending industry-related trainings and
        events.
      </p>

      <p>
        While at university, I worked part-time at TEKNOVOL, a digital agency in Isparta, mainly on WordPress as well as
        HTML, CSS, JS and SEO. I shared what I learned as articles on{' '}
        <ExternalLink href='https://webmaster.kitchen/author/bilal' lang='en' track={webmasterKitchenTrack}>
          webmaster.kitchen
        </ExternalLink>
        , one of the agency&apos;s projects. We also organized Webmaster Meetups, monthly gatherings on web topics where
        new technologies were discussed, and I was actively involved as an organizer.
      </p>

      <p>
        After graduating, I joined Testinium, where I had done my internship. I worked with technologies such as
        Angular, React, Webpack, SCSS and ES6, and played an active role in developing SaaS products such as Testinium,
        Loadium and Oobeya.
      </p>

      <p>
        After about two years at Testinium, I moved into e-commerce with GittiGidiyor, where I got to know technologies
        such as Next.js, React, GraphQL, Styled Components, Jest and Storybook. I also gained a basic understanding of
        Docker and Kubernetes.
      </p>

      <p>
        I then worked at sahibinden.com as a Sr. Front-end Developer, supporting projects across several teams,
        primarily those of the payments team, with a particular focus on developing and strengthening payment flows. On
        the payments team, I successfully delivered Masterpass integrations across a range of payment pages. I also
        gained in-depth expertise in key payment integrations such as Virtual POS, İyzico and Asseco.
      </p>

      <p>I currently work at Letgo as a Sr. Front-end Engineer.</p>
    </>
  )
};

export const About = ({ lang }: { lang: Locale }) => {
  return <Section title={getDictionary(lang).home.about}>{content[lang]}</Section>;
};
