import type { ReactNode } from 'react';
import type { Localized } from '@i18n/config';

export type Experience = {
  id: string;
  img: { src: string; alt: string };
  companyName: string;
  position: string;
  description: Localized<string>;
  start: string;
  end?: string;
  skills: (string | Localized<string>)[];
  sections: {
    companyName: string;
    img: { src: string; alt: string };
    content: Localized<ReactNode>;
  }[];
};

export const EXPERIENCES: Experience[] = [
  {
    img: {
      src: '/images/letgo.png',
      alt: 'Letgo'
    },
    companyName: 'Letgo',
    position: 'Sr. Front-end Engineer, Full Time',
    description: {
      tr: 'Letgo, kullanıcıların ikinci el eşya satışı yapmasını sağlayan bir web sitesi ve mobil uygulamasıdır. ',
      en: 'Letgo is a website and mobile app that lets users sell second-hand items.'
    },
    start: '10/2025',
    id: 'letgo',
    skills: [],
    sections: [
      {
        img: {
          src: '/images/letgo.png',
          alt: 'Letgo'
        },
        companyName: 'Letgo',
        content: {
          tr: (
            <>
              <p>
                Letgo, kullanıcıların ikinci el eşya satışı yapmasını sağlayan bir web sitesi ve mobil
                uygulamasıdır.{' '}
              </p>
            </>
          ),
          en: (
            <>
              <p>Letgo is a website and mobile app that lets users sell second-hand items.</p>
            </>
          )
        }
      }
    ]
  },
  {
    img: {
      src: '/images/sahibinden.png',
      alt: 'Sahibinden.com'
    },
    companyName: 'Sahibinden.com',
    position: 'Sr. Front-end Developer, Full Time',
    description: {
      tr: 'sahibinden.com, gayrimenkul, vasıta, alışveriş ürünleri ve hizmetler gibi birçok kategoride ilan ve e-ticaret işlemlerinin yapıldığı online bir platformdur.',
      en: 'sahibinden.com is an online platform for classified listings and e-commerce across many categories, including real estate, vehicles, shopping and services.'
    },
    start: '09/2021',
    end: '12/2023',
    id: 'sahibinden.com',
    skills: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'SASS',
      'AngularJS',
      'jQuery',
      'MySQL',
      'Stylus',
      'Front-end Coding',
      'Front-End Development'
    ],
    sections: [
      {
        companyName: 'Sahibinden.com',
        img: {
          src: '/images/sahibinden.png',
          alt: 'Sahibinden.com'
        },
        content: {
          tr: (
            <>
              <p>
                <a href='https://sahibinden.com' target='_blank' rel='noopener noreferrer'>
                  <b>sahibinden.com</b>
                </a>
                , gayrimenkul, vasıta, alışveriş ürünleri ve hizmetler gibi birçok kategoride ilan ve e-ticaret
                işlemlerinin yapıldığı online bir platformdur.
              </p>
              <p>
                Ödeme takımı projeleri başta olmak üzere farklı takımların projelerine destek sağladım. Özellikle ödeme
                süreçlerinin geliştirilmesi ve güçlendirilmesi üzerine çalıştım. Ödeme takımında, bir dizi ödeme
                sayfasında Masterpass entegrasyonlarını başarıyla gerçekleştirdim. Ayrıca, Sanal Pos, İyzico, Asseco
                gibi önemli ödeme entegrasyonları konusunda derin bir uzmanlık kazandım.
              </p>
              <p>
                Teknoloji dönüşümünün bir parçası olarak Angular JS&apos;den Angular&apos;a geçiş sürecinde etkin bir
                rol üstlendim, şirketin kullanıcı arayüzünün modernizasyonunda aktif rol oynadım. Ayrıca, manuel ve
                otomasyon testlerini destekleyici uygulamalar tasarlayarak iş süreçlerini optimize etmeye ve
                kolaylaştırmaya katkı sağladım.
              </p>
              <p>
                Aynı zamanda inşaat projeleri ve araç tedarik sistemi gibi farklı projelerin gelişiminde de etkin bir
                rol oynadım, bu projelerin başarılı bir şekilde tamamlanmasına yardımcı oldum. Deneyimlerim, hem teknik
                becerilerimi hem de iş süreçlerine olan katkımı güçlendirmeme olanak tanıdı.
              </p>
            </>
          ),
          en: (
            <>
              <p>
                <a href='https://sahibinden.com' target='_blank' rel='noopener noreferrer'>
                  <b>sahibinden.com</b>
                </a>{' '}
                is an online platform for classified listings and e-commerce across many categories, including real
                estate, vehicles, shopping and services.
              </p>
              <p>
                I supported projects across several teams, primarily those of the payments team, with a particular focus
                on developing and strengthening payment flows. On the payments team, I successfully delivered Masterpass
                integrations across a range of payment pages. I also gained in-depth expertise in key payment
                integrations such as Virtual POS, İyzico and Asseco.
              </p>
              <p>
                As part of the company&apos;s technology transformation, I played an active role in the migration from
                AngularJS to Angular and in modernizing the company&apos;s user interface. I also helped optimize and
                streamline business processes by designing tools that support manual and automated testing.
              </p>
              <p>
                I also played an active role in the development of other projects, such as construction projects and a
                vehicle supply system, helping bring them to successful completion. This experience strengthened both my
                technical skills and my contribution to business processes.
              </p>
            </>
          )
        }
      }
    ]
  },
  {
    img: {
      src: '/images/gittigidiyor.png',
      alt: 'Gittigidiyor'
    },
    companyName: 'Gittigidiyor',
    position: 'Front-end Engineer, Full Time',
    description: {
      tr: 'GittiGidiyor.com, eBay ailesinin bir üyesi olup, alıcılarla satıcıları buluşturan bir e-ticaret sitesidır.',
      en: 'GittiGidiyor.com, a member of the eBay family, is an e-commerce marketplace that connects buyers and sellers.'
    },
    start: '11/2020',
    end: '09/2021',
    id: 'gittigidiyor',
    skills: [
      'React.js',
      'Next.js',
      'GraphQL',
      'styled-components',
      'Apollo GraphQL',
      'storybook',
      'Jest',
      'JavaScript',
      'HTML',
      'CSS',
      'PHP'
    ],
    sections: [
      {
        img: {
          src: '/images/gittigidiyor.png',
          alt: 'Gittigidiyor'
        },
        companyName: 'Gittigidiyor',
        content: {
          tr: (
            <>
              <p>
                <a href='https://gittigidiyor.com' target='_blank' rel='noopener noreferrer'>
                  <b>GittiGidiyor.com</b>
                </a>
                , eBay ailesinin bir üyesi olup, alıcılarla satıcıları buluşturan bir e-ticaret sitesidır.
              </p>

              <p>
                Ürün girişlerinin geliştirildiği ekip içinde yer alarak, ürün girişlerini daha kullanıcı dostu ve
                sorunsuz hale getirme konusunda çalıştım. Bu süreçte Next.js, React, GraphQL, Styled Components, Jest ve
                Storybook gibi çağdaş teknolojileri kullanarak mikro uygulamaların oluşturulması ve yenilenmesinde
                önemli bir rol üstlendim. Ayrıca, ön yüz uygulamasının backend ile iletişimini geliştirmek amacıyla BFF
                (Back-For-Frontend) katmanında Apollo Server kullanarak çeşitli geliştirmeler gerçekleştirdim. Docker ve
                Kubernetes gibi konteynerleme teknolojilerine yönelik bilgi dağarcığımı genişleterek, projelerin daha
                verimli ve ölçeklenebilir bir şekilde yönetilmesine katkı sağladım. Bu deneyimler, hem teknik
                yeteneklerimi hem de çok çeşitli projelere katkı sağlama becerimi olgunlaştırmama olanak sağladı.
              </p>
            </>
          ),
          en: (
            <>
              <p>
                <a href='https://gittigidiyor.com' target='_blank' rel='noopener noreferrer'>
                  <b>GittiGidiyor.com</b>
                </a>
                , a member of the eBay family, is an e-commerce marketplace that connects buyers and sellers.
              </p>

              <p>
                As part of the team responsible for product listings, I worked on making the listing experience more
                user-friendly and seamless. I played a key role in building and rebuilding micro frontends with modern
                technologies such as Next.js, React, GraphQL, Styled Components, Jest and Storybook. I also delivered a
                number of improvements to the BFF (Backend for Frontend) layer using Apollo Server to improve
                communication between the front end and the backend. By broadening my knowledge of containerization
                technologies such as Docker and Kubernetes, I helped manage projects more efficiently and at scale. This
                experience helped me mature both my technical skills and my ability to contribute to a wide range of
                projects.
              </p>
            </>
          )
        }
      }
    ]
  },
  {
    img: {
      src: '/images/testinium.png',
      alt: 'Testinium'
    },
    companyName: 'Testinium',
    position: 'Front-end Developer, Full Time',
    description: {
      tr: 'Testinium, test otomasyonu ve test yönetimi alanında hizmet veren bir yazılım şirketidir. ',
      en: 'Testinium is a software company that provides test automation and test management services.'
    },
    start: '11/07/2018',
    end: '11/2020',
    id: 'testinium',
    skills: ['Angular', 'TypeScript', 'WebSocket', 'JavaScript', 'Webpack', 'HTML', 'SCSS', 'jQuery', 'Git'],
    sections: [
      {
        img: {
          src: '/images/testinium.png',
          alt: 'Testinium'
        },
        companyName: 'Testinium',
        content: {
          tr: (
            <>
              <p>
                <a href='https://testinium.com' target='_blank' rel='noopener noreferrer'>
                  <b>Testinium</b>
                </a>
                , test otomasyonu konusunda planlama, raporlama ve yönetim arayüzü sunan bir ürün.
              </p>
              <p>
                Bu projenin otomasyon tarafında (testinium.io) Angular, TypeScript, CSS, HTML, jQuery, JavaScript,
                Bootstrap ve Git gibi teknolojileri/kütüphaneleri kullanarak projenin geliştirilmesi ve hatalarının
                çözülmesinde katkıda bulundum.{' '}
              </p>
              <p>
                Bu projenin web sitesini (testinium.com) Webpack, SCSS, ES6, EJS gibi teknolojiler kullanarak statik bir
                yapı geliştirilmesinde katkıda bulundum.
              </p>
            </>
          ),
          en: (
            <>
              <p>
                <a href='https://testinium.com' target='_blank' rel='noopener noreferrer'>
                  <b>Testinium</b>
                </a>{' '}
                is a product that provides planning, reporting and management interfaces for test automation.
              </p>
              <p>
                On the automation side of the product (testinium.io), I contributed to development and bug fixing using
                technologies and libraries such as Angular, TypeScript, CSS, HTML, jQuery, JavaScript, Bootstrap and
                Git.
              </p>
              <p>
                I contributed to building the product website (testinium.com) as a static site using technologies such
                as Webpack, SCSS, ES6 and EJS.
              </p>
            </>
          )
        }
      },
      {
        img: {
          src: '/images/loadium.png',
          alt: 'Loadium'
        },
        companyName: 'Loadium',
        content: {
          tr: (
            <>
              <p>
                <a href='https://loadium.com' target='_blank' rel='noopener noreferrer'>
                  <b>Loadium</b>
                </a>
                , yük testi yapmanızı ve yaptığınız testlerin raporlanması/yönetimini sağlayan bir ürün.
              </p>
              <p>
                Bu projenin otomasyon tarafında (loadium.io) Angular, TypeScript, CSS, HTML, jQuery, JavaScript,
                Bootstrap ve Git gibi teknolojileri/kütüphaneleri kullanarak projenin geliştirilmesi ve hatalarının
                çözülmesinde katkıda bulundum.{' '}
              </p>
              <p>Bu projenin web sitesini (loadium.com) WordPress kullanarak tasarladım.</p>
            </>
          ),
          en: (
            <>
              <p>
                <a href='https://loadium.com' target='_blank' rel='noopener noreferrer'>
                  <b>Loadium</b>
                </a>{' '}
                is a product that lets you run load tests and report on and manage them.
              </p>
              <p>
                On the automation side of the product (loadium.io), I contributed to development and bug fixing using
                technologies and libraries such as Angular, TypeScript, CSS, HTML, jQuery, JavaScript, Bootstrap and
                Git.
              </p>
              <p>I designed the product website (loadium.com) using WordPress.</p>
            </>
          )
        }
      },
      {
        img: {
          src: '/images/oobeya.png',
          alt: 'Oobeya'
        },
        companyName: 'Oobeya',
        content: {
          tr: (
            <>
              <p>
                <b>Oobeya</b>, bir yazılım projesinin kalitesinin herkes tarafından okunabilir ve anlaşılabilir hale
                getirmek için farklı ortamlardan ve araçlardan kaliteyle ilgili ölçümleri toplayıp grafiklerle ve
                metrikleri gösteren bir ürün.
              </p>
              <p>
                Bu projede Angular, TypeScript, SCSS, HTML, JavaScript, NG Zorro, Echarts ve Git gibi
                teknolojileri/kütüphaneleri kullanarak projenin geliştirilmesinde etkin rol oynadım.{' '}
              </p>
            </>
          ),
          en: (
            <>
              <p>
                <b>Oobeya</b> is a product that makes the quality of a software project readable and understandable for
                everyone by collecting quality measurements from different environments and tools and presenting them as
                charts and metrics.
              </p>
              <p>
                I played an active role in developing the product using technologies and libraries such as Angular,
                TypeScript, SCSS, HTML, JavaScript, NG Zorro, Echarts and Git.
              </p>
            </>
          )
        }
      }
    ]
  },
  {
    img: {
      src: '/images/teknovol.png',
      alt: 'Teknovol'
    },
    companyName: 'Teknovol',
    position: 'Web Developer, Part Time',
    description: {
      tr: 'Teknovol bir Dijital İnteraktif Ajans ve Web Tasarım şirketidir.',
      en: 'Teknovol is a digital interactive agency and web design company.'
    },
    start: '10/2016',
    end: '07/2018',
    id: 'teknovol',
    skills: [
      'JavaScript',
      'HTML',
      'CSS',
      { tr: 'SEO (Arama Motoru Optimizasyonu)', en: 'SEO (Search Engine Optimization)' },
      'WordPress',
      'PrestaShop',
      'jQuery',
      'PHP',
      'Web Development'
    ],
    sections: [
      {
        companyName: 'Teknovol',
        img: {
          src: '/images/teknovol.png',
          alt: 'Teknovol'
        },
        content: {
          tr: (
            <>
              <p>
                <a href='https://teknovol.com.tr' target='_blank' rel='noopener noreferrer'>
                  Teknovol
                </a>
                , web tasarım, SEM (Arama Motoru Reklamları), SEO (Arama Motoru Optimizasyonu), sosyal medya yönetimi,
                sosyal medya reklamları, içerik stratejisi oluşturma ve bu oluşturulan stratejiler pazarlama bütçeleri
                yönetimi gibi birçok alanda çalışmaktadır.
              </p>

              <p>
                Teknovol &apos;de öğrencilik sürecimde part-time Web Developer olarak birçok müşteri için responsive web
                tasarım, SEO çalışması ve sosyal medya yönetimi yaptım.
              </p>

              <p>
                Teknovol &apos;ün projesi olan Webmaster.Kitchen &apos;in geliştirilmesi konusunda detek oldum. Ayrıca
                yeni teknolojiler araştırmak ve öğrenmek için front-end, web development alanlarında birçok makale
                yazdım.
              </p>

              <p>
                Webmaster.Kitchen ekibiyle beraber Webmaster Meetup organizasyonu yaptık. Webmaster Meetup her ay web
                dünyasına, web teknolojilerine ilgi duyan profesyonellerin bir araya geldiği aylık buluşmalar serisidir.
                Her buluşma özel bir konu ve gündeme sahiptir. Konunun uzmanları tarafından anlatımlar yapılarak
                etkileşimli bir sohbet ortamında anlatımlar gerçekleştirilir.
              </p>
            </>
          ),
          en: (
            <>
              <p>
                <a href='https://teknovol.com.tr' target='_blank' rel='noopener noreferrer'>
                  Teknovol
                </a>{' '}
                works across many areas, including web design, SEM (search engine marketing), SEO (search engine
                optimization), social media management, social media advertising, content strategy and managing the
                marketing budgets behind those strategies.
              </p>

              <p>
                While I was a student, I worked part-time at Teknovol as a Web Developer, delivering responsive web
                design, SEO and social media management for many clients.
              </p>

              <p>
                I supported the development of Webmaster.Kitchen, a Teknovol project. I also wrote many articles on
                front-end and web development as a way to research and learn new technologies.
              </p>

              <p>
                Together with the Webmaster.Kitchen team, we organized Webmaster Meetup, a series of monthly gatherings
                for professionals interested in the web and web technologies. Each meetup has its own topic and agenda,
                with talks given by subject-matter experts in an interactive, conversational setting.
              </p>
            </>
          )
        }
      }
    ]
  }
];
