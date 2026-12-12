import Link from 'next/link';
import { CookiePreferencesButton } from '@components/consent/cookie-preferences-button';
import { ContactEmail, LegalList, LegalPage, LegalSection, LegalTable } from '@components/legal';
import { GA_MEASUREMENT_ID } from '@lib/analytics/config';
import { CONSENT_COOKIE } from '@lib/consent/consent';
import { LOCALE_COOKIE } from '@i18n/config';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';

const gaSessionCookie = `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, '')}`;

const CookiePolicyTr = () => {
  const routes = getRoutes('tr');

  return (
    <>
      <p>
        Çerezler, bir sitenin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Bu sayfa, sitemde hangi çerezlerin neden
        kullanıldığını ve tercihinizi nasıl değiştirebileceğinizi açıklar. Kişisel verilerle ilgili tüm ayrıntılar{' '}
        <Link href={routes.privacy}>Gizlilik Bildirimi</Link> sayfasındadır.
      </p>

      <LegalSection title='Kullanılan çerezler'>
        <LegalTable
          caption='Kullanılan çerezler'
          headers={['Çerez', 'Sağlayıcı', 'Amaç', 'Süre', 'Tür']}
          rows={[
            [
              <code key='name'>{LOCALE_COOKIE}</code>,
              'bilalucar.com',
              'Seçtiğiniz dili hatırlar ve ana sayfayı bu dilde açar. Yalnızca dil değiştiriciye tıkladığınızda yazılır.',
              '1 yıl',
              'Zorunlu (tercih)'
            ],
            [
              <code key='name'>{CONSENT_COOKIE}</code>,
              'bilalucar.com',
              'Çerez tercihinizi (kabul veya ret) hatırlar, böylece bu bildirim tekrar gösterilmez.',
              '6 ay',
              'Zorunlu'
            ],
            [
              <code key='name'>_ga</code>,
              'Google Analytics (bilalucar.com adına)',
              'Ziyaretçileri birbirinden ayırt etmek için rastgele bir kimlik saklar.',
              '13 ay',
              'Analitik, yalnızca onayla'
            ],
            [
              <code key='name'>{gaSessionCookie}</code>,
              'Google Analytics (bilalucar.com adına)',
              'Oturumun durumunu (oturum sayısı, son ziyaret zamanı) saklar.',
              '13 ay',
              'Analitik, yalnızca onayla'
            ]
          ]}
        />
        <p>
          Zorunlu çerezler, istediğiniz hizmeti (seçtiğiniz dil, kaydettiğiniz çerez tercihi) sunmak için gereklidir ve
          onay gerektirmez. Analitik çerezler yalnızca &quot;Kabul et&quot; düğmesine bastığınızda yazılır.
        </p>
        <p>
          Bunlara ek olarak, yalnızca geliştirici hata ayıklaması için özel bir adresle (<code>?analytics_debug=1</code>
          ) açıldığında ve analitik çerezleri kabul ettiyseniz, tarayıcının oturum deposuna (sessionStorage){' '}
          <code>analytics_debug</code> adlı bir işaret yazılır; sekme kapanınca silinir.
        </p>
      </LegalSection>

      <LegalSection title='Google Analytics'>
        <LegalList>
          <li>
            Google Analytics, siz &quot;Kabul et&quot; demeden yüklenmez: o zamana kadar Google&apos;a hiçbir istek
            gitmez ve <code>_ga</code> çerezi oluşmaz.
          </li>
          <li>
            Kabul ederseniz yalnızca analitik çerezlere izin verilir. Reklam amaçlı izin sinyalleri her zaman
            &quot;reddedildi&quot; olarak gönderilir, Google Signals kapalıdır ve siteye bağlı bir reklam hesabı yoktur.
          </li>
          <li>Google Analytics verileri 14 ay sonra otomatik olarak silinir.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title='Vercel Web Analytics'>
        <p>
          Site, toplu ziyaret istatistiği için Vercel Web Analytics da kullanır. Bu araç çerez kullanmaz ve
          tarayıcınızda bir şey saklamaz; ziyaretçileri, istekten üretilen ve 24 saatte bir sıfırlanan bir özet değerle
          ayırt eder. Cihazınıza bilgi yazmadığı için onaya bağlı değildir ve her ziyarette çalışır. Hukuki sebebi meşru
          menfaattir; ayrıntılar <Link href={routes.privacy}>Gizlilik Bildirimi</Link> sayfasındadır.
        </p>
      </LegalSection>

      <LegalSection title='Tercihinizi değiştirmek'>
        <p>
          Kararınızı dilediğiniz an değiştirebilirsiniz:{' '}
          <CookiePreferencesButton>Çerez tercihleri</CookiePreferencesButton> (bu bağlantı her sayfanın altında da var).
          Onayınızı geri çektiğinizde Google Analytics durur ve <code>_ga</code> çerezleri tarayıcınızdan silinir.
        </p>
        <p>
          Çerezleri tarayıcınızın ayarlarından da silebilir veya engelleyebilirsiniz. Zorunlu çerezleri engellerseniz
          dil ve çerez tercihiniz hatırlanmaz.
        </p>
      </LegalSection>

      <LegalSection title='İletişim'>
        <p>
          Çerezlerle ilgili sorularınız için: <ContactEmail />
        </p>
      </LegalSection>
    </>
  );
};

const CookiePolicyEn = () => {
  const routes = getRoutes('en');

  return (
    <>
      <p>
        Cookies are small text files that a website stores in your browser. This page explains which cookies my site
        uses, why, and how you can change your choice. All details on personal data are in the{' '}
        <Link href={routes.privacy}>Privacy Notice</Link>.
      </p>

      <LegalSection title='Cookies in use'>
        <LegalTable
          caption='Cookies in use'
          headers={['Cookie', 'Provider', 'Purpose', 'Duration', 'Type']}
          rows={[
            [
              <code key='name'>{LOCALE_COOKIE}</code>,
              'bilalucar.com',
              'Remembers the language you chose and opens the home page in it. Only set when you use the language switcher.',
              '1 year',
              'Strictly necessary (preference)'
            ],
            [
              <code key='name'>{CONSENT_COOKIE}</code>,
              'bilalucar.com',
              'Remembers your cookie choice (accept or reject), so this notice is not shown again.',
              '6 months',
              'Strictly necessary'
            ],
            [
              <code key='name'>_ga</code>,
              'Google Analytics (on behalf of bilalucar.com)',
              'Stores a random ID to tell visitors apart.',
              '13 months',
              'Analytics, only with consent'
            ],
            [
              <code key='name'>{gaSessionCookie}</code>,
              'Google Analytics (on behalf of bilalucar.com)',
              'Stores the session state (session count, time of last visit).',
              '13 months',
              'Analytics, only with consent'
            ]
          ]}
        />
        <p>
          Strictly necessary cookies are needed to provide what you asked for (your language, your saved cookie choice)
          and do not require consent. Analytics cookies are only set when you press &quot;Accept&quot;.
        </p>
        <p>
          In addition, only when the site is opened with a special developer debugging address (
          <code>?analytics_debug=1</code>) and you have accepted analytics cookies, a flag named{' '}
          <code>analytics_debug</code> is written to the browser&apos;s session storage; it is removed when the tab is
          closed.
        </p>
      </LegalSection>

      <LegalSection title='Google Analytics'>
        <LegalList>
          <li>
            Google Analytics is not loaded until you press &quot;Accept&quot;: until then no request is sent to Google
            and no <code>_ga</code> cookie is created.
          </li>
          <li>
            If you accept, only analytics cookies are allowed. Advertising consent signals are always sent as
            &quot;denied&quot;, Google Signals is turned off and no advertising account is linked to the site.
          </li>
          <li>Google Analytics data is deleted automatically after 14 months.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title='Vercel Web Analytics'>
        <p>
          The site also uses Vercel Web Analytics for aggregated visit statistics. It uses no cookies and stores nothing
          in your browser; it tells visitors apart by a hash derived from the request that is reset every 24 hours. As
          it writes nothing to your device, it does not depend on consent and runs on every visit. Its legal basis is
          legitimate interest; see the <Link href={routes.privacy}>Privacy Notice</Link> for details.
        </p>
      </LegalSection>

      <LegalSection title='Changing your choice'>
        <p>
          You can change your decision at any time:{' '}
          <CookiePreferencesButton>Cookie preferences</CookiePreferencesButton> (this link is also at the bottom of
          every page). When you withdraw your consent, Google Analytics stops and the <code>_ga</code> cookies are
          deleted from your browser.
        </p>
        <p>
          You can also delete or block cookies in your browser settings. If you block strictly necessary cookies, your
          language and cookie choice will not be remembered.
        </p>
      </LegalSection>

      <LegalSection title='Contact'>
        <p>
          Questions about cookies: <ContactEmail />
        </p>
      </LegalSection>
    </>
  );
};

export const CookiePolicy = ({ lang }: { lang: Locale }) => (
  <LegalPage lang={lang} title={getDictionary(lang).legal.cookiePolicy}>
    {lang === 'tr' ? <CookiePolicyTr /> : <CookiePolicyEn />}
  </LegalPage>
);
