import { useSyncExternalStore } from 'react';
import {
  CONSENT_COOKIE,
  type ConsentChoice,
  type ConsentState,
  parseConsent,
  readCookie,
  serializeConsentCookie
} from './consent';

/**
 * Client-side consent store, shared by the banner, the footer button, the GA
 * loader and `trackEvent`. The cookie is the source of truth, so every tab and
 * every page load sees the same choice.
 */

type Listener = () => void;

const consentListeners = new Set<Listener>();
const preferencesListeners = new Set<Listener>();

let preferencesOpen = false;
let returnFocusTo: HTMLElement | null = null;

const notify = (listeners: Set<Listener>) => listeners.forEach((listener) => listener());

/** The stored choice, or `unset`. Always `unset` on the server. */
export const getConsent = (): ConsentChoice | 'unset' =>
  typeof document === 'undefined' ? 'unset' : parseConsent(readCookie(document.cookie, CONSENT_COOKIE));

export const hasAnalyticsConsent = () => getConsent() === 'granted';

export const setConsent = (choice: ConsentChoice) => {
  document.cookie = serializeConsentCookie(choice, { secure: window.location.protocol === 'https:' });
  notify(consentListeners);
};

const subscribeConsent = (listener: Listener) => {
  consentListeners.add(listener);

  return () => consentListeners.delete(listener);
};

/** The stored choice; `unknown` during the server render and hydration, so markup always matches. */
export const useConsent = (): ConsentState =>
  useSyncExternalStore<ConsentState>(subscribeConsent, getConsent, () => 'unknown');

/** Reopens the banner (footer "Cookie preferences"); focus goes back to `opener` when it closes. */
export const openConsentPreferences = (opener?: HTMLElement | null) => {
  returnFocusTo = opener ?? null;
  preferencesOpen = true;
  notify(preferencesListeners);
};

/** Closes the reopened banner and returns focus to the element that opened it. */
export const closeConsentPreferences = () => {
  const target = returnFocusTo;

  returnFocusTo = null;
  preferencesOpen = false;
  notify(preferencesListeners);

  return target;
};

const subscribePreferences = (listener: Listener) => {
  preferencesListeners.add(listener);

  return () => preferencesListeners.delete(listener);
};

export const usePreferencesOpen = () =>
  useSyncExternalStore(
    subscribePreferences,
    () => preferencesOpen,
    () => false
  );
