import type { EventName, EventParams } from './events';
import './gtag';

/**
 * A destination for analytics events. Add another provider here (and to
 * `providers` below) to send the same events somewhere else.
 */
export type AnalyticsProvider = {
  name: string;
  send: (name: EventName, params: EventParams) => void;
};

/**
 * Google Analytics 4 through the global `gtag` that `loadGoogleAnalytics`
 * defines after the visitor accepts analytics cookies (see
 * `lib/analytics/google-analytics.ts`). Without consent `gtag` does not exist
 * and this is a no-op; `trackEvent` also checks consent before calling it.
 * When only gtag.js is blocked, events are queued in `dataLayer` and never
 * sent, which is harmless.
 */
export const googleAnalytics: AnalyticsProvider = {
  name: 'ga4',
  send: (name, params) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }
};

export const providers: AnalyticsProvider[] = [googleAnalytics];
