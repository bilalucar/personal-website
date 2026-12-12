'use client';

import { openConsentPreferences } from '@lib/consent/store';

/** Reopens the cookie banner, so that consent can be changed or withdrawn at any time. */
export const CookiePreferencesButton = ({ children, className }: { children: string; className?: string }) => (
  <button
    type='button'
    className={className ?? 'underline underline-offset-[0.2em] cursor-pointer'}
    onClick={(event) => openConsentPreferences(event.currentTarget)}
  >
    {children}
  </button>
);
