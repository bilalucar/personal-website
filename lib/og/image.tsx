import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { PROFILE, SITE_URL, THEME_COLOR } from '@constants/profile';

/** Open Graph / Twitter `summary_large_image` size. */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export const OG_IMAGE_CONTENT_TYPE = 'image/png';

export type OgImageContent = {
  /** Main line, e.g. "İş Deneyimi" or a company name. */
  title: string;
  /** Optional second line, e.g. a job title. */
  subtitle?: string;
  /** Small label above the title, e.g. the section a detail page belongs to. Uppercase it with the page's locale ("i" -> "İ" in Turkish). */
  eyebrow?: string;
};

const colors = {
  background: '#09090b',
  panel: THEME_COLOR,
  foreground: '#fafafa',
  muted: '#a1a1aa',
  border: '#3f3f46'
};

const siteHost = new URL(SITE_URL).host.replace(/^www\./, '');

/**
 * Satori's bundled font only covers basic Latin, so ğ, ş, ı, İ etc. need a
 * font with Latin Extended-A. Inter is licensed under the SIL OFL (see
 * assets/fonts/OFL.txt). Images are generated at build time, so these reads
 * happen once per image.
 */
const loadAssets = async () => {
  const dir = process.cwd();
  const [regular, semiBold, logo] = await Promise.all([
    readFile(join(dir, 'assets/fonts/Inter-Regular.ttf')),
    readFile(join(dir, 'assets/fonts/Inter-SemiBold.ttf')),
    readFile(join(dir, 'public', PROFILE.image), 'base64')
  ]);

  return { regular, semiBold, logo: `data:image/jpeg;base64,${logo}` };
};

const titleSize = (title: string) => (title.length > 40 ? 56 : title.length > 24 ? 68 : 84);

export const renderOgImage = async ({ title, subtitle, eyebrow }: OgImageContent) => {
  const { regular, semiBold, logo } = await loadAssets();

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: `linear-gradient(135deg, ${colors.panel} 0%, ${colors.background} 70%)`,
        color: colors.foreground,
        fontFamily: 'Inter'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
        <img
          src={logo}
          alt=''
          width={72}
          height={72}
          style={{ borderRadius: 9999, border: `2px solid ${colors.border}` }}
        />
        <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>{PROFILE.name}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {eyebrow ? <div style={{ fontSize: 30, color: colors.muted, letterSpacing: 3 }}>{eyebrow}</div> : null}
        <div
          style={{
            fontSize: titleSize(title),
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            maxWidth: 1050
          }}
        >
          {title}
        </div>
        {subtitle ? <div style={{ fontSize: 38, color: colors.muted, maxWidth: 1050 }}>{subtitle}</div> : null}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${colors.border}`,
          paddingTop: 28,
          fontSize: 28,
          color: colors.muted
        }}
      >
        <div>{siteHost}</div>
        <div style={{ width: 56, height: 6, borderRadius: 3, background: colors.foreground }} />
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
      fonts: [
        { name: 'Inter', data: regular, weight: 400, style: 'normal' },
        { name: 'Inter', data: semiBold, weight: 600, style: 'normal' }
      ]
    }
  );
};
