import { buildEventParams, type CommonParams, type EventName, type EventParamsMap, type Lang } from './events';
import { hasAnalyticsConsent } from '@lib/consent/store';
import { providers } from './providers';

const DEBUG_QUERY_PARAM = 'analytics_debug';
const DEBUG_STORAGE_KEY = 'analytics_debug';

/**
 * `?analytics_debug=1` turns on GA4 debug mode for the rest of the tab's
 * session (so it survives client-side navigation); `?analytics_debug=0` turns
 * it off again.
 */
const isDebugMode = (): boolean => {
  try {
    const flag = new URLSearchParams(window.location.search).get(DEBUG_QUERY_PARAM);

    if (flag === '1') {
      window.sessionStorage.setItem(DEBUG_STORAGE_KEY, '1');
    } else if (flag === '0') {
      window.sessionStorage.removeItem(DEBUG_STORAGE_KEY);
    }

    return window.sessionStorage.getItem(DEBUG_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

const getLang = (): Lang => (document.documentElement.lang === 'en' ? 'en' : 'tr');

/**
 * The page itself is not added: GA4 records `page_location` on every event
 * ("Page path" in reports), and `page_path` is a reserved gtag field that
 * would be swallowed and rewrite `page_location`. ClickTracker fires before a
 * client-side navigation starts, so `page_location` is the page clicked on.
 */
const getCommonParams = (): CommonParams => ({
  lang: getLang(),
  ...(isDebugMode() ? { debug_mode: true as const } : {})
});

/**
 * Sends an event to every provider. Safe to call anywhere on the client: it
 * never throws, and does nothing on the server, without analytics consent or
 * when analytics is blocked.
 */
export const trackEvent = <Name extends EventName>(
  name: Name,
  params: EventParamsMap[Name] | Record<string, string>
) => {
  // No consent, no event. Checked first, so that nothing (not even the debug
  // flag in sessionStorage) is written before the visitor accepts.
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) {
    return;
  }

  const eventParams = buildEventParams(params, getCommonParams());

  if (process.env.NODE_ENV === 'development') {
    console.debug('[analytics]', name, eventParams);
  }

  for (const provider of providers) {
    try {
      provider.send(name, eventParams);
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.debug(`[analytics] ${provider.name} failed`, error);
      }
    }
  }
};
