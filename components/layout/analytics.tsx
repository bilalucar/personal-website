import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react';
import { ClickTracker } from '@components/analytics/click-tracker';

export const SiteAnalytics = () => (
  <>
    <GoogleAnalytics gaId='G-6JSN30ZXWX' />
    <Analytics />
    <ClickTracker />
  </>
);
