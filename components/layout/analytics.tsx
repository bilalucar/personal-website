import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react';

export const SiteAnalytics = () => (
  <>
    <GoogleAnalytics gaId='G-6JSN30ZXWX' />
    <Analytics />
  </>
);
