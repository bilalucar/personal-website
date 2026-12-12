import type { EventName, EventParams } from './events';

/**
 * A destination for analytics events. Add another provider here (and to
 * `providers` below) to send the same events somewhere else.
 */
export type AnalyticsProvider = {
  name: string;
  send: (name: EventName, params: EventParams) => void;
};

type Gtag = (command: 'event', name: string, params: EventParams) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

/**
 * Google Analytics 4 through the global `gtag` that `GoogleAnalytics` from
 * `@next/third-parties/google` defines. When the init script has not run
 * (dev before hydration, script blocked) this is a no-op. When only gtag.js is
 * blocked, events are queued in `dataLayer` and never sent, which is harmless.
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
