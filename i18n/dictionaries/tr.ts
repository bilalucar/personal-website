export const tr = {
  menu: {
    home: 'Anasayfa',
    experience: 'İş Deneyimi',
    education: 'Eğitim',
    contact: 'İletişim'
  },
  languageSwitcher: {
    label: 'Dil seçimi'
  },
  home: {
    experience: 'İş Deneyimi',
    skills: 'Yeteneklerim',
    skillList: 'Yeteneklerim',
    software: 'Kullandığım Yazılımlar',
    about: 'Hakkımda',
    contact: 'İletişim'
  },
  details: 'Detaylar',
  a11y: {
    skipToContent: 'İçeriğe geç',
    newTab: '(yeni sekmede açılır)',
    mainMenu: 'Ana menü'
  },
  present: 'Devam Ediyor',
  notFound: {
    message: 'Sayfa bulunamadı.',
    backHome: 'Ana sayfaya dön'
  },
  footer: {
    rights: 'Tüm hakları saklıdır.',
    legal: 'Yasal bağlantılar'
  },
  consent: {
    title: 'Çerezler',
    description:
      'İzin verirseniz, siteyi nasıl kullandığınızı anlamak için Google Analytics çerezleri kullanıyorum. Reklam yok; bu çerezler siz kabul etmeden yüklenmez.',
    policyLink: 'Çerez Politikası',
    accept: 'Kabul et',
    reject: 'Reddet',
    close: 'Kapat',
    current: 'Şu anki tercihiniz:',
    currentGranted: 'Kabul edildi.',
    currentDenied: 'Reddedildi.'
  },
  legal: {
    privacy: 'Gizlilik',
    privacyTitle: 'Gizlilik Bildirimi',
    cookiePolicy: 'Çerez Politikası',
    cookiePreferences: 'Çerez tercihleri',
    lastUpdated: 'Son güncelleme:'
  },
  seo: {
    /** Shown under the name on the home page's share image. */
    role: 'Front-end Geliştirici',
    homeTitle: 'Bilal Uçar - Front-end Geliştirici | JavaScript | Angular',
    homeDescription:
      'Angular, React, JavaScript, SCSS, Ionic, Firebase gibi teknolojileri kullanıyorum. Front-end alanında kendimi geliştirmeye çalışıyorum.',
    experienceDescription: (companies: string) =>
      `Bilal Uçar'ın iş deneyimi: ${companies}. Pozisyonlar, çalışma tarihleri ve kullanılan teknolojiler.`,
    educationDescription: (schools: string) => `Bilal Uçar'ın eğitimi: ${schools}.`,
    educationDetailDescription: (name: string, date: string) => `Bilal Uçar'ın eğitimi: ${name} (${date}).`,
    privacyDescription:
      'bilalucar.com hangi kişisel verileri, hangi amaçla ve hangi hukuki sebeple işliyor; KVKK ve GDPR kapsamındaki haklarınız.',
    cookiePolicyDescription:
      'bilalucar.com hangi çerezleri kullanıyor, ne kadar süre saklıyor ve çerez tercihlerinizi nasıl değiştirebilirsiniz.'
  }
};

export type Dictionary = typeof tr;
