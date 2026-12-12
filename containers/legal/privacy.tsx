import Link from 'next/link';
import { CookiePreferencesButton } from '@components/consent/cookie-preferences-button';
import { ContactEmail, LegalList, LegalPage, LegalSection, LegalTable } from '@components/legal';
import { DATA_CONTROLLER } from '@constants/legal';
import { SITE_URL } from '@constants/profile';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';

const siteHost = new URL(SITE_URL).host;

const PrivacyTr = () => {
  const routes = getRoutes('tr');

  return (
    <>
      <p>
        Bu metin, {siteHost} adresindeki kişisel web sitemi ziyaret ettiğinizde hangi kişisel verilerin, hangi amaçla ve
        hangi hukuki sebeple işlendiğini; 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve AB Genel Veri Koruma
        Tüzüğü (GDPR) kapsamındaki haklarınızı açıklar. Çerezlerin ayrıntıları{' '}
        <Link href={routes.cookiePolicy}>Çerez Politikası</Link> sayfasındadır.
      </p>

      <LegalSection title='1. Veri sorumlusu'>
        <p>
          Veri sorumlusu {DATA_CONTROLLER}&apos;dır. Gizlilikle ilgili her soru ve başvuru için: <ContactEmail />
        </p>
      </LegalSection>

      <LegalSection title='2. Hangi verileri işliyorum?'>
        <LegalList>
          <li>
            <strong>Bağlantı verileri:</strong> Bir sayfayı açtığınızda tarayıcınız; IP adresinizi, tarayıcı ve cihaz
            bilgisini (user-agent), istenen adresi, tarih ve saati ve geldiğiniz sayfayı (referrer) sitenin barındırma
            sağlayıcısı Vercel&apos;e gönderir. Bu, sayfanın size ulaştırılması için teknik olarak zorunludur.
          </li>
          <li>
            <strong>Vercel Web Analytics:</strong> Çerez kullanmayan, toplu bir ziyaret istatistiğidir: hangi sayfaların
            görüntülendiği, geldiğiniz site, ülke, cihaz türü, tarayıcı ve işletim sistemi. Vercel&apos;in açıklamasına
            göre ziyaretçiler, istekten üretilen ve 24 saatte bir sıfırlanan bir özet değerle (hash) ayırt edilir;
            tarayıcınızda bir şey saklanmaz ve sizi siteler veya günler arasında izlemez.
          </li>
          <li>
            <strong>Google Analytics 4 (yalnızca izin verirseniz):</strong> Tarayıcınıza yazılan rastgele bir ziyaretçi
            kimliği (<code>_ga</code> çerezi), görüntülediğiniz sayfalar, sayfada kaydırma, menü, dil değiştirme, detay
            ve sosyal medya bağlantılarına tıklamalar, dış bağlantılar ve dosya indirmeleri, yaklaşık konum (ülke,
            şehir), cihaz, tarayıcı, dil ve geldiğiniz sayfa. Google Analytics 4 IP adresinizi kaydetmez, yalnızca
            yaklaşık konumu belirlemek için kullanır. Google Signals kapalıdır, siteye bağlı hiçbir reklam hesabı
            (Google Ads, AdSense vb.) yoktur ve reklam amaçlı tüm izin sinyalleri her zaman &quot;reddedildi&quot;
            olarak gönderilir.
          </li>
          <li>
            <strong>Benimle iletişime geçerseniz:</strong> E-posta, telefon veya WhatsApp ile yazdığınızda gönderdiğiniz
            ad, iletişim bilgisi ve mesajın içeriği.
          </li>
          <li>
            <strong>Tercih çerezleri:</strong> Dil tercihiniz (<code>lang</code>) ve çerez tercihiniz (
            <code>cookie_consent</code>). Bunlar sizi tanımlamaz.
          </li>
        </LegalList>
        <p>Sitede üyelik, form, yorum veya reklam yoktur. Verileriniz satılmaz ve reklam için kullanılmaz.</p>
      </LegalSection>

      <LegalSection title='3. Amaçlar ve hukuki sebepler'>
        <LegalTable
          caption='Amaçlar ve hukuki sebepler'
          headers={['Veri', 'Amaç', 'Hukuki sebep']}
          rows={[
            [
              'Bağlantı verileri',
              'Siteyi size sunmak, güvenliği sağlamak, hataları tespit etmek',
              'KVKK md. 5/2-f ve GDPR md. 6/1-f (meşru menfaat)'
            ],
            [
              'Vercel Web Analytics',
              'Hangi içeriklerin ilgi gördüğünü toplu olarak görmek',
              'KVKK md. 5/2-f ve GDPR md. 6/1-f (meşru menfaat)'
            ],
            [
              'Google Analytics',
              'Sitenin nasıl kullanıldığını anlamak ve geliştirmek',
              'KVKK md. 5/1 ve GDPR md. 6/1-a (açık rıza)'
            ],
            [
              'İletişim',
              'Mesajınıza cevap vermek, iş birliği teklifinizi değerlendirmek',
              'KVKK md. 5/2-c ve 5/2-f, GDPR md. 6/1-b ve 6/1-f (sözleşme öncesi adımlar, meşru menfaat)'
            ],
            [
              'Tercih çerezleri',
              'Seçtiğiniz dili ve çerez tercihinizi hatırlamak',
              'KVKK md. 5/2-f ve GDPR md. 6/1-f (meşru menfaat); zorunlu çerez olduğu için onay gerekmez'
            ]
          ]}
        />
        <p>
          Google Analytics için verdiğiniz izni dilediğiniz an geri çekebilirsiniz:{' '}
          <CookiePreferencesButton>Çerez tercihleri</CookiePreferencesButton>. Geri çekme, o zamana kadar yapılan
          işlemeyi etkilemez.
        </p>
      </LegalSection>

      <LegalSection title='4. Saklama süreleri'>
        <LegalList>
          <li>
            <strong>Bağlantı verileri:</strong> Vercel&apos;in kendi saklama süreleriyle sınırlıdır; bu kayıtları ayrıca
            saklamıyorum.
          </li>
          <li>
            <strong>Vercel Web Analytics:</strong> Yalnızca toplu, kimliksiz istatistik olarak saklanır.
          </li>
          <li>
            <strong>Google Analytics:</strong> Olay ve kullanıcı düzeyindeki veriler 14 ay sonra otomatik olarak
            silinir. <code>_ga</code> çerezleri 13 ay sonra sona erer.
          </li>
          <li>
            <strong>İletişim:</strong> Yazışmamız sona erdikten sonra en fazla 1 yıl; bir iş ilişkisi kurulursa
            kanunların öngördüğü süre boyunca.
          </li>
          <li>
            <strong>Tercih çerezleri:</strong> <code>lang</code> 1 yıl, <code>cookie_consent</code> 6 ay.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title='5. Kimlere ve hangi ülkelere aktarılıyor?'>
        <LegalList>
          <li>
            <strong>Vercel Inc. (ABD):</strong> Sitenin barındırılması ve Vercel Web Analytics. Bağlantı verileri
            Vercel&apos;in ABD dahil farklı ülkelerdeki sunucularında işlenir.
          </li>
          <li>
            <strong>Google LLC (ABD) ve Avrupa&apos;daki ziyaretçiler için Google Ireland Limited:</strong> Yalnızca
            izin verirseniz, Google Analytics. Veriler Google&apos;ın ABD dahil sunucularında işlenir.
          </li>
        </LegalList>
        <p>
          KVKK md. 9 kapsamında Google Analytics için yurt dışına aktarım açık rızanıza, barındırma ve Vercel Web
          Analytics için aktarım ise hizmet sağlayıcının standart sözleşme hükümlerine dayanır. AB&apos;den ABD&apos;ye
          aktarımlarda GDPR kapsamındaki güvenceler, sağlayıcıların AB-ABD Veri Gizliliği Çerçevesi sertifikası ve
          Avrupa Komisyonu&apos;nun standart sözleşme hükümleridir.
        </p>
      </LegalSection>

      <LegalSection title='6. Haklarınız'>
        <p>KVKK md. 11 uyarınca;</p>
        <LegalList>
          <li>kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme,</li>
          <li>işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
          <li>yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
          <li>eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
          <li>KVKK md. 7 çerçevesinde silinmesini veya yok edilmesini isteme,</li>
          <li>düzeltme ve silme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
          <li>yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,</li>
          <li>
            kanuna aykırı işleme nedeniyle zarara uğrarsanız zararın giderilmesini talep etme haklarına sahipsiniz.
          </li>
        </LegalList>
        <p>
          AB&apos;deki ziyaretçiler GDPR kapsamında ayrıca erişim, düzeltme, silme, işlemenin kısıtlanması, veri
          taşınabilirliği ve meşru menfaate dayanan işlemeye itiraz haklarına (md. 15–21) sahiptir; verdikleri rızayı
          her zaman geri çekebilir ve bulundukları ülkedeki veri koruma otoritesine şikâyette bulunabilirler.
        </p>
        <p>
          Başvurularınızı <ContactEmail /> adresine gönderebilirsiniz. Başvurunuzu en geç 30 gün içinde ücretsiz olarak
          sonuçlandırırım. Cevabı yetersiz bulursanız Kişisel Verileri Koruma Kurulu&apos;na şikâyette bulunabilirsiniz.
        </p>
      </LegalSection>

      <LegalSection title='7. Diğer sitelere bağlantılar'>
        <p>
          Sitede GitHub, LinkedIn, WhatsApp ve çalıştığım şirketlerin sitelerine bağlantılar vardır. Bu bağlantılara
          tıkladığınızda o sitelerin kendi gizlilik politikaları geçerli olur.
        </p>
      </LegalSection>

      <LegalSection title='8. Değişiklikler'>
        <p>
          Bu metin değişirse güncel hali bu sayfada yayımlanır ve yukarıdaki tarih güncellenir. Kullanılan çerezler
          değişirse çerez tercihiniz yeniden sorulur.
        </p>
      </LegalSection>
    </>
  );
};

const PrivacyEn = () => {
  const routes = getRoutes('en');

  return (
    <>
      <p>
        This notice explains which personal data is processed when you visit my personal website at {siteHost}, why and
        on what legal basis, and your rights under the Turkish Personal Data Protection Law No. 6698 (KVKK) and the EU
        General Data Protection Regulation (GDPR). Cookies are described in detail in the{' '}
        <Link href={routes.cookiePolicy}>Cookie Policy</Link>.
      </p>

      <LegalSection title='1. Data controller'>
        <p>
          The data controller is {DATA_CONTROLLER}. For any privacy question or request: <ContactEmail />
        </p>
      </LegalSection>

      <LegalSection title='2. What data I process'>
        <LegalList>
          <li>
            <strong>Connection data:</strong> When you open a page, your browser sends your IP address, browser and
            device information (user agent), the requested address, the date and time and the page you came from
            (referrer) to Vercel, the site&apos;s hosting provider. This is technically required to deliver the page.
          </li>
          <li>
            <strong>Vercel Web Analytics:</strong> Cookieless, aggregated visit statistics: which pages are viewed, the
            referring site, country, device type, browser and operating system. According to Vercel, visitors are told
            apart by a hash derived from the request that is reset every 24 hours; nothing is stored in your browser and
            you are not tracked across sites or days.
          </li>
          <li>
            <strong>Google Analytics 4 (only with your permission):</strong> a random visitor ID stored in your browser
            (the <code>_ga</code> cookie), the pages you view, scrolling, clicks on the menu, the language switcher,
            detail and social media links, outbound links and file downloads, approximate location (country, city),
            device, browser, language and the referring page. Google Analytics 4 does not log your IP address; it only
            uses it to derive the approximate location. Google Signals is turned off, no advertising account (Google
            Ads, AdSense, etc.) is linked to the site, and all advertising consent signals are always sent as
            &quot;denied&quot;.
          </li>
          <li>
            <strong>If you contact me:</strong> the name, contact details and message you send by e-mail, phone or
            WhatsApp.
          </li>
          <li>
            <strong>Preference cookies:</strong> your language (<code>lang</code>) and your cookie choice (
            <code>cookie_consent</code>). They do not identify you.
          </li>
        </LegalList>
        <p>The site has no accounts, forms, comments or ads. Your data is not sold and not used for advertising.</p>
      </LegalSection>

      <LegalSection title='3. Purposes and legal bases'>
        <LegalTable
          caption='Purposes and legal bases'
          headers={['Data', 'Purpose', 'Legal basis']}
          rows={[
            [
              'Connection data',
              'Delivering the site, keeping it secure, finding errors',
              'KVKK Art. 5(2)(f) and GDPR Art. 6(1)(f) (legitimate interest)'
            ],
            [
              'Vercel Web Analytics',
              'Seeing in aggregate which content is of interest',
              'KVKK Art. 5(2)(f) and GDPR Art. 6(1)(f) (legitimate interest)'
            ],
            [
              'Google Analytics',
              'Understanding how the site is used and improving it',
              'KVKK Art. 5(1) and GDPR Art. 6(1)(a) (consent)'
            ],
            [
              'Contact',
              'Replying to your message, considering your collaboration request',
              'KVKK Art. 5(2)(c) and 5(2)(f), GDPR Art. 6(1)(b) and 6(1)(f) (pre-contractual steps, legitimate interest)'
            ],
            [
              'Preference cookies',
              'Remembering your language and cookie choice',
              'KVKK Art. 5(2)(f) and GDPR Art. 6(1)(f) (legitimate interest); strictly necessary, so no consent is needed'
            ]
          ]}
        />
        <p>
          You can withdraw your consent for Google Analytics at any time:{' '}
          <CookiePreferencesButton>Cookie preferences</CookiePreferencesButton>. Withdrawing does not affect processing
          that took place before.
        </p>
      </LegalSection>

      <LegalSection title='4. Retention'>
        <LegalList>
          <li>
            <strong>Connection data:</strong> limited to Vercel&apos;s own retention periods; I do not keep these logs
            myself.
          </li>
          <li>
            <strong>Vercel Web Analytics:</strong> kept only as aggregated, anonymous statistics.
          </li>
          <li>
            <strong>Google Analytics:</strong> event-level and user-level data is deleted automatically after 14 months.
            The <code>_ga</code> cookies expire after 13 months.
          </li>
          <li>
            <strong>Contact:</strong> at most 1 year after our conversation ends; if we start working together, for as
            long as the law requires.
          </li>
          <li>
            <strong>Preference cookies:</strong> <code>lang</code> 1 year, <code>cookie_consent</code> 6 months.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title='5. Recipients and transfers abroad'>
        <LegalList>
          <li>
            <strong>Vercel Inc. (USA):</strong> hosting and Vercel Web Analytics. Connection data is processed on
            Vercel&apos;s servers in several countries, including the USA.
          </li>
          <li>
            <strong>Google LLC (USA), and Google Ireland Limited for visitors in Europe:</strong> Google Analytics, only
            with your permission. Data is processed on Google&apos;s servers, including in the USA.
          </li>
        </LegalList>
        <p>
          Under KVKK Art. 9, the transfer abroad for Google Analytics is based on your explicit consent, and the
          transfer for hosting and Vercel Web Analytics on the provider&apos;s standard contractual clauses. For
          transfers from the EU to the USA, the GDPR safeguards are the providers&apos; certification under the EU-US
          Data Privacy Framework and the European Commission&apos;s standard contractual clauses.
        </p>
      </LegalSection>

      <LegalSection title='6. Your rights'>
        <p>Under KVKK Art. 11 you have the right to:</p>
        <LegalList>
          <li>learn whether your personal data is processed and, if so, request information about it,</li>
          <li>learn the purpose of the processing and whether the data is used accordingly,</li>
          <li>know the third parties in Türkiye or abroad to whom it is transferred,</li>
          <li>ask for it to be corrected if it is incomplete or inaccurate,</li>
          <li>ask for it to be deleted or destroyed under KVKK Art. 7,</li>
          <li>ask for corrections and deletions to be passed on to the third parties it was transferred to,</li>
          <li>object to an outcome against you that results solely from automated analysis,</li>
          <li>claim compensation if you suffer damage from unlawful processing.</li>
        </LegalList>
        <p>
          Visitors in the EU also have the rights of access, rectification, erasure, restriction of processing, data
          portability and to object to processing based on legitimate interest (GDPR Art. 15–21). They may withdraw
          their consent at any time and lodge a complaint with the data protection authority in their country.
        </p>
        <p>
          Send your requests to <ContactEmail />. I will answer free of charge within 30 days at the latest. If you are
          not satisfied with the answer, you can complain to the Turkish Personal Data Protection Board (Kişisel
          Verileri Koruma Kurulu).
        </p>
      </LegalSection>

      <LegalSection title='7. Links to other sites'>
        <p>
          The site links to GitHub, LinkedIn, WhatsApp and the websites of companies I have worked for. When you follow
          these links, those sites&apos; own privacy policies apply.
        </p>
      </LegalSection>

      <LegalSection title='8. Changes'>
        <p>
          If this notice changes, the current version is published on this page and the date above is updated. If the
          cookies in use change, you will be asked for your cookie choice again.
        </p>
      </LegalSection>
    </>
  );
};

export const Privacy = ({ lang }: { lang: Locale }) => (
  <LegalPage lang={lang} title={getDictionary(lang).legal.privacyTitle}>
    {lang === 'tr' ? <PrivacyTr /> : <PrivacyEn />}
  </LegalPage>
);
