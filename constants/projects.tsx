import type { Localized } from '@i18n/config';

export type ProjectImage = {
  src: string;
  alt: Localized<string>;
  width: number;
  height: number;
};

export type Project = {
  /** URL slug and analytics `item_id`. Never change it once published. */
  id: string;
  name: string;
  /** A few words for the share image, e.g. "Window layout manager"; the platform is added after it. */
  tagline: Localized<string>;
  /** One sentence for cards and the meta description. */
  summary: Localized<string>;
  /** A short paragraph for the detail page. */
  description: Localized<string>;
  features: Localized<string[]>;
  technologies: string[];
  /** schema.org `programmingLanguage` of the source code. */
  programmingLanguage: string;
  platform: {
    /** Shown to visitors, e.g. "macOS 13+". */
    label: string;
    /** schema.org `operatingSystem`. */
    operatingSystem: string;
    /** schema.org `applicationCategory`. */
    applicationCategory: string;
  };
  /** SPDX id and the URL of the license text. */
  license: { id: string; url: string };
  release: {
    version: string;
    /** Release date of `version`, ISO 8601 (`YYYY-MM-DD`). */
    date: string;
  };
  /** An honest note on how to install it (signing, first launch). */
  installNote: Localized<string>;
  links: {
    download: string;
    source: string;
  };
  icon: ProjectImage;
  screenshots: ProjectImage[];
};

export const PROJECTS: Project[] = [
  {
    id: 'deskset',
    name: 'Deskset',
    tagline: {
      tr: 'Pencere düzeni yöneticisi',
      en: 'Window layout manager'
    },
    summary: {
      tr: 'Pencere düzenlerini birden çok ekran ve macOS masaüstü genelinde kaydedip tek kısayolla geri getiren menü çubuğu uygulaması.',
      en: 'A menu bar app that saves window layouts across multiple displays and macOS desktops and brings them back with one shortcut.'
    },
    description: {
      tr: 'Deskset, macOS için ücretsiz ve açık kaynaklı bir pencere düzeni yöneticisi. Uygulamalarınızı bir kez yerleştirip düzen olarak kaydediyorsunuz; kodlama, toplantı ya da yazı için hazırladığınız düzen tek kısayolla, doğru ekrana ve doğru masaüstüne geri geliyor. Swift ile yazıldı, verileriniz yalnızca Mac’inizde kalıyor.',
      en: 'Deskset is a free, open source window layout manager for macOS. Arrange your apps once and save them as a layout; your coding, meeting or writing setup then comes back to the right display and the right desktop with a single shortcut. It is written in Swift and your data stays on your Mac.'
    },
    features: {
      tr: [
        'Birden çok ekran ve macOS masaüstü (Spaces) desteği; eksik masaüstleri gerektiğinde oluşturulur.',
        'Pencere konumları ekrana oranla saklanır, farklı çözünürlüklere uyum sağlar.',
        'Her düzene ayrı bir klavye kısayolu atanabilir.',
        'Kapalı uygulamaları önce açar, sonra yerleştirir.',
        'Ekran eşleştirme: bağlı ekran sayısına uyan düzeni seçer, istenirse monitör takılıp çıkarıldığında kendiliğinden uygular.',
        'Uygulanan düzeni 30 dakika içinde geri alabilirsiniz.',
        'Düzenleri .deskset dosyalarıyla Mac’ler arasında taşıyabilirsiniz.',
        'deskset:// adresleriyle Kestirmeler, Raycast veya Alfred üzerinden otomasyon.',
        'Hesap ve analitik yok; tüm veriler yerelde.',
        'Türkçe ve İngilizce arayüz.'
      ],
      en: [
        'Multiple displays and macOS desktops (Spaces); missing desktops are created when needed.',
        'Window positions are stored relative to the screen, so they adapt to different resolutions.',
        'A keyboard shortcut for each layout.',
        'Opens closed apps before arranging them.',
        'Display matching: picks the layout that fits the connected displays, optionally when you plug in or unplug a monitor.',
        'Undo an applied layout for up to 30 minutes.',
        'Move layouts between Macs as .deskset files.',
        'Automation with deskset:// URLs from Shortcuts, Raycast or Alfred.',
        'No account and no analytics; all data stays local.',
        'English and Turkish interface.'
      ]
    },
    technologies: ['Swift', 'SwiftUI', 'macOS', 'Sparkle'],
    programmingLanguage: 'Swift',
    platform: {
      label: 'macOS 13+',
      operatingSystem: 'macOS 13 or later',
      applicationCategory: 'UtilitiesApplication'
    },
    license: { id: 'MIT', url: 'https://github.com/bilalucar/deskset/blob/main/LICENSE' },
    release: {
      version: '1.0.0',
      date: '2026-12-02'
    },
    installNote: {
      tr: 'Evrensel DMG, Apple silicon ve Intel Mac’lerde çalışır. Uygulama yerel (ad hoc) imzalıdır ve Apple noter onayı yoktur; bu yüzden macOS ilk açılışta uyarı gösterebilir. DMG’yi GitHub sürüm sayfasından indirdiğinizden emin olun, ardından Sistem Ayarları → Gizlilik ve Güvenlik altındaki “Yine de Aç” ile başlatın.',
      en: 'The universal DMG runs on Apple silicon and Intel Macs. The app is ad hoc signed and not notarized by Apple, so macOS may warn you on first launch. Make sure you downloaded the DMG from the GitHub releases page, then use “Open Anyway” under System Settings → Privacy & Security.'
    },
    links: {
      download: 'https://github.com/bilalucar/deskset/releases/latest',
      source: 'https://github.com/bilalucar/deskset'
    },
    icon: {
      src: '/images/projects/deskset-icon.png',
      alt: { tr: 'Deskset uygulama simgesi', en: 'Deskset app icon' },
      width: 256,
      height: 256
    },
    screenshots: [
      {
        src: '/images/projects/deskset-layout-manager.png',
        alt: {
          tr: 'Deskset düzen yöneticisi: “Coding” düzeni seçili, ⌃⌥⌘1 kısayolu atanmış; önizlemede Safari ve Terminal birinci masaüstünde yan yana, Notes ikinci masaüstünde.',
          en: 'Deskset layout manager with the “Coding” layout selected and the ⌃⌥⌘1 shortcut assigned; the preview shows Safari and Terminal side by side on desktop 1 and Notes on desktop 2.'
        },
        width: 900,
        height: 600
      }
    ]
  }
];
