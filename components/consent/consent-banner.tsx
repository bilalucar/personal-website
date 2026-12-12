'use client';

import { useEffect, useId, useRef } from 'react';
import Link from 'next/link';
import type { ConsentChoice } from '@lib/consent/consent';
import { closeConsentPreferences, setConsent, useConsent, usePreferencesOpen } from '@lib/consent/store';
import type { Locale } from '@i18n/config';
import { getDictionary } from '@i18n/dictionaries';
import { getRoutes } from '@i18n/routes';

/** Height reserved at the bottom of the page while the banner is open, so it never covers focused content. */
const BANNER_SPACE_VAR = '--consent-banner-space';

/** Both choices look exactly the same: no option is made more prominent than the other. */
const choiceClassName =
  'flex-1 min-w-[8rem] cursor-pointer rounded border-2 border-foreground bg-foreground px-4 py-2 font-semibold text-background';

/**
 * Cookie consent banner. Rendered only on the client (the server snapshot is
 * `unknown`), so static HTML stays the same for everyone and there is no
 * hydration mismatch. It is `position: fixed`, so it causes no layout shift,
 * and it never takes focus on load; it is placed early in the DOM so that
 * keyboard users reach it right after the skip link.
 */
export const ConsentBanner = ({ lang }: { lang: Locale }) => {
  const consent = useConsent();
  const preferencesOpen = usePreferencesOpen();
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  const t = getDictionary(lang).consent;

  const visible = consent === 'unset' || (preferencesOpen && consent !== 'unknown');
  const reopened = preferencesOpen && (consent === 'granted' || consent === 'denied');

  // Opened from the footer by the visitor: move focus into the banner.
  useEffect(() => {
    if (preferencesOpen) {
      ref.current?.focus();
    }
  }, [preferencesOpen]);

  // Reserve space below the page while the banner is open (WCAG 2.4.11 Focus Not Obscured).
  useEffect(() => {
    const element = ref.current;
    const root = document.documentElement;

    if (!visible || !element) {
      return;
    }

    const update = () => root.style.setProperty(BANNER_SPACE_VAR, `${element.offsetHeight + 32}px`);
    const observer = new ResizeObserver(update);

    // Browsers do not scroll an element that is inside the viewport but under the banner, so do it here.
    const revealFocused = (event: FocusEvent) => {
      const target = event.target;

      if (!(target instanceof Element) || element.contains(target)) {
        return;
      }

      const overlap = target.getBoundingClientRect().bottom - element.getBoundingClientRect().top + 16;

      if (overlap > 16) {
        window.scrollBy({ top: overlap });
      }
    };

    update();
    observer.observe(element);
    document.addEventListener('focusin', revealFocused);

    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', revealFocused);
      root.style.removeProperty(BANNER_SPACE_VAR);
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  const restoreFocus = (opener: HTMLElement | null) => {
    if (opener?.isConnected) {
      opener.focus();

      return;
    }

    // The banner disappears with the focused button in it: continue at the main content.
    const main = document.getElementById('main');

    if (main && ref.current?.contains(document.activeElement)) {
      if (!main.hasAttribute('tabindex')) {
        main.setAttribute('tabindex', '-1');
      }

      main.focus({ preventScroll: true });
    }
  };

  const close = () => restoreFocus(closeConsentPreferences());

  const choose = (choice: ConsentChoice) => {
    const opener = preferencesOpen ? closeConsentPreferences() : null;

    // Move focus before the banner unmounts, while the focused button still exists.
    restoreFocus(opener);
    setConsent(choice);
  };

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && reopened) {
          event.stopPropagation();
          close();
        }
      }}
      className='fixed inset-x-4 bottom-4 z-40 mx-auto max-w-xl rounded-lg border border-foreground/20 bg-background p-4 text-foreground shadow-lg sm:p-5'
    >
      <p id={titleId} className='font-bold'>
        {t.title}
      </p>
      <p className='mt-2 text-sm'>
        {t.description}{' '}
        <Link href={getRoutes(lang).cookiePolicy} className='underline underline-offset-[0.2em]'>
          {t.policyLink}
        </Link>
      </p>
      {reopened && (
        <p className='mt-2 text-sm'>
          {t.current} <strong>{consent === 'granted' ? t.currentGranted : t.currentDenied}</strong>
        </p>
      )}
      <div className='mt-4 flex flex-wrap gap-3'>
        <button type='button' className={choiceClassName} onClick={() => choose('denied')}>
          {t.reject}
        </button>
        <button type='button' className={choiceClassName} onClick={() => choose('granted')}>
          {t.accept}
        </button>
      </div>
      {reopened && (
        <button
          type='button'
          className='mt-3 cursor-pointer text-sm underline underline-offset-[0.2em]'
          onClick={close}
        >
          {t.close}
        </button>
      )}
    </section>
  );
};
