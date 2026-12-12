import { Analytics } from '@vercel/analytics/react';
import { ClickTracker } from '@components/analytics/click-tracker';
import { ConsentedGoogleAnalytics } from '@components/analytics/google-analytics';

/**
 * Google Analytics loads only after the visitor accepts analytics cookies
 * (see docs/analytics.md#consent). Vercel Web Analytics is cookieless and
 * loads for everyone; `ClickTracker` sends nothing without consent.
 */
export const SiteAnalytics = () => (
  <>
    <ConsentedGoogleAnalytics />
    <Analytics />
    <ClickTracker />
  </>
);
