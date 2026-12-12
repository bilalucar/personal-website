type ConsentValue = 'granted' | 'denied';

export type ConsentParams = Partial<
  Record<'analytics_storage' | 'ad_storage' | 'ad_user_data' | 'ad_personalization', ConsentValue>
> & { wait_for_update?: number };

/** The subset of the gtag.js API this site uses. */
export type Gtag = {
  (command: 'consent', action: 'default' | 'update', params: ConsentParams): void;
  (command: 'js', date: Date): void;
  (command: 'config', id: string, params?: Record<string, unknown>): void;
  (command: 'event', name: string, params?: Record<string, unknown>): void;
};

declare global {
  interface Window {
    /** Defined by `loadGoogleAnalytics` once the visitor has accepted analytics cookies. */
    gtag?: Gtag;
    dataLayer?: unknown[];
    /** GA's own opt-out flag: while `true`, gtag.js sends nothing for that measurement id. */
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}
