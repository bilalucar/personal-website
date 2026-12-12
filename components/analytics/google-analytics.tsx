'use client';

import { useEffect } from 'react';
import { disableGoogleAnalytics, loadGoogleAnalytics } from '@lib/analytics/google-analytics';
import { useConsent } from '@lib/consent/store';

/** Loads GA only with consent, and stops it (and deletes its cookies) when consent is missing or withdrawn. */
export const ConsentedGoogleAnalytics = () => {
  const consent = useConsent();

  useEffect(() => {
    if (consent === 'granted') {
      loadGoogleAnalytics();
    } else if (consent !== 'unknown') {
      disableGoogleAnalytics();
    }
  }, [consent]);

  return null;
};
