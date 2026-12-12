'use client';

import { useEffect } from 'react';
import { parseTrackDataset } from '@lib/analytics/events';
import { trackEvent } from '@lib/analytics/track';

/**
 * Sends an analytics event for every click on an element with `data-track`
 * (see docs/analytics.md). One listener for the whole page, so tracked
 * components can stay server components. Keyboard activation of links and
 * buttons (Enter/Space) dispatches `click` too, so it is covered.
 *
 * The listener runs in the capture phase so it sees the click before Next.js
 * starts a client-side navigation, while the URL (GA4's `page_location`) is
 * still the page the click happened on.
 */
export const ClickTracker = () => {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-track]') : null;
      const tracked = target ? parseTrackDataset(target.dataset) : null;

      if (tracked) {
        trackEvent(tracked.name, tracked.params);
      }
    };

    window.addEventListener('click', handleClick, { capture: true });

    return () => window.removeEventListener('click', handleClick, { capture: true });
  }, []);

  return null;
};
