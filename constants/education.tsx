import type { ReactNode } from 'react';
import { ExternalLink } from '@components/link/external-link';
import type { Localized } from '@i18n/config';

export type Education = {
  id: string;
  img: { src: string; alt: string };
  name: Localized<string>;
  description: Localized<string>;
  start: string;
  end?: string;
  sections: {
    name: Localized<string>;
    img?: { src: string; alt: string };
    content: Localized<ReactNode>;
  }[];
};

export const EDUCATION: Education[] = [
  {
    img: {
      src: '/images/sdu.png',
      alt: 'Süleyman Demirel Üniversitesi'
    },
    name: {
      tr: 'Süleyman Demirel Üniversitesi, Bilgisayar Mühendisliği',
      en: 'Süleyman Demirel University, Computer Engineering'
    },
    description: { tr: '', en: '' },
    start: '09/2014',
    end: '06/2018',
    id: 'sdu',
    sections: [
      {
        img: {
          src: '/images/sdu.png',
          alt: 'Süleyman Demirel Üniversitesi'
        },
        name: { tr: 'Süleyman Demirel Üniversitesi', en: 'Süleyman Demirel University' },
        content: {
          tr: (
            <>
              <p>Süleyman Demirel Üniversitesi ‘nde Bilgisayar Mühendisliği bölümünü bitirdim.</p>
              <p>
                <ExternalLink href='/files/lisans-ders-icerikleri.pdf' lang='tr'>
                  Lisans ders içerikleri (PDF)
                </ExternalLink>
              </p>
            </>
          ),
          en: (
            <>
              <p>I graduated from Süleyman Demirel University with a degree in Computer Engineering.</p>
              <p>
                <ExternalLink href='/files/lisans-ders-icerikleri.pdf' hrefLang='tr' lang='en'>
                  Undergraduate course contents (PDF, Turkish)
                </ExternalLink>
              </p>
            </>
          )
        }
      },
      {
        name: { tr: 'Eğitim / Konferans', en: 'Training / Conferences' },
        content: {
          tr: (
            <>
              <h3 className='text-lg font-bold'>Bilişim Mucitleri</h3>
              <p>
                Üniversitedeyken 28 Kasım 2016 – 3 Aralık 2016 tarihleri arasında Bilişim Mucitleri Eğitimi‘ne katıldım.
                Bilişim Mucitleri, Habitat Derneği ve Samsung &apos;un ülkemizdeki mobil yazılımcı sayısını arttırmak ve
                mobil yazılım alanında girişimciliği desteklemek için bir araya gelerek oluşturdukları bir projedir. Bu
                proje ile beş günün sonunda temel düzeyde Android programlama anlatabilir bir düzeye geldim. Sonrasında
                üniversiteye döndükten sonra verdiğim eğitimlerle katılımcılara temel düzeyde Android programlama
                öğrettim.
              </p>
              <br />
              <h3 className='text-lg font-bold'>AB2017 / Aksaray - Modern Web ve PHP</h3>
              <p>
                Üniversitelerde bilgi teknolojileri konusunda ilgili grupları bir araya getirerek, bilgi
                teknolojilerinde ulusal altyapı, araştırma ve geliştirme, üretim, eğitim ve kullanım alanlarını tüm
                boyutlarıyla tanıtmak, tartışmak, birikimleri paylaşmak ve ortak politikalar oluşturmak amaçlarıyla her
                sene Akademik Bilişim Kurs ve Konferansları düzenleniyor. Bende Akademik Bilişim 2017 &apos;de Modern
                Web ve PHP kursuna katıldım. 4 günlük bir eğitim gördüm. Ömer Çıtak ve Eray Aydın &apos;dan çok keyifli
                bir kurs aldık. Bir sunucuya attığımız istekten tutun MVC yapısına, Laravel’den PHP açıklarına birçok
                şey öğrendik.{' '}
              </p>
              <br />
              <p>
                Bunlar dışında ayrıntısına girmek istemediğim BİLMÖK 2018, İzmir Bilişim Zirvesi gibi konferanslara da
                katıldım.
              </p>
            </>
          ),
          en: (
            <>
              <h3 className='text-lg font-bold'>Bilişim Mucitleri</h3>
              <p>
                While at university, I attended the Bilişim Mucitleri (IT Inventors) training between 28 November and 3
                December 2016. Bilişim Mucitleri is a project created jointly by the Habitat Association and Samsung to
                increase the number of mobile developers in Turkey and to support entrepreneurship in mobile software.
                By the end of the five days, I had reached the point where I could teach Android programming at a basic
                level. After returning to university, I taught basic Android programming to participants in the
                trainings I gave.
              </p>
              <br />
              <h3 className='text-lg font-bold'>AB2017 / Aksaray - Modern Web and PHP</h3>
              <p>
                Every year, Akademik Bilişim (Academic Informatics) courses and conferences bring together university
                groups working on information technologies to present and discuss national infrastructure, research and
                development, production, education and usage in IT in all their aspects, share experience and shape
                common policies. I attended the four-day Modern Web and PHP course at Akademik Bilişim 2017. We had a
                very enjoyable course with Ömer Çıtak and Eray Aydın and learned a great deal, from what happens when a
                request reaches a server to the MVC pattern, and from Laravel to PHP security vulnerabilities.
              </p>
              <br />
              <p>
                I also attended other conferences, such as BİLMÖK 2018 and İzmir Bilişim Zirvesi (Izmir IT Summit),
                which I will not go into in detail here.
              </p>
            </>
          )
        }
      }
    ]
  },
  {
    img: {
      src: '/images/aof.png',
      alt: 'Anadolu Üniversitesi'
    },
    name: {
      tr: 'Anadolu Üniversitesi, Web Tasarımı ve Kodlama',
      en: 'Anadolu University, Web Design and Coding'
    },
    description: { tr: '', en: '' },
    start: '09/2016',
    end: '06/2019',
    id: 'aof',
    sections: [
      {
        img: {
          src: '/images/aof.png',
          alt: 'Anadolu Üniversitesi'
        },
        name: { tr: 'Anadolu Üniversitesi', en: 'Anadolu University' },
        content: {
          tr: (
            <>
              <p>Anadolu Üniversitesi ‘nde Web Tasarımı ve Kodlama bölümünü bitirdim.</p>
            </>
          ),
          en: (
            <>
              <p>I completed the Web Design and Coding program at Anadolu University.</p>
            </>
          )
        }
      }
    ]
  }
];
