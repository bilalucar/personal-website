# Analytics

The site sends page views and click events to Google Analytics 4 (`G-6JSN30ZXWX`), **only after the visitor accepts
analytics cookies** (see [Consent](#consent)). Vercel Analytics is also loaded, for page views only; it is cookieless and
does not wait for consent.

- `components/layout/analytics.tsx` loads GA (through `ConsentedGoogleAnalytics`), Vercel Analytics and `ClickTracker`.
- `lib/analytics/events.ts` is the event catalogue: event names, their typed params and pure helpers.
- `lib/analytics/track.ts` exports `trackEvent(name, params)`, which adds the common params and sends the event to
  every provider.
- `lib/analytics/providers.ts` lists the providers. Only GA4 is enabled today.
- `components/analytics/click-tracker.tsx` is one client component that listens for clicks on the whole page and sends
  the event described by the clicked element's `data-track` attributes.

Event and parameter names are registered in GA4 as custom dimensions. **Do not rename them**; add new ones instead.

## Event catalogue

Every event also gets these params automatically:

| Param        | Example     | Notes                                                        |
| ------------ | ----------- | ------------------------------------------------------------ |
| `lang`       | `tr` / `en` | Language of the page (`<html lang>`).                        |
| `debug_mode` | `true`      | Only with `?analytics_debug=1`, see [Debugging](#debugging). |

The page where the click happened is GA4's built-in `page_location` ("Page path and screen class" in reports), which
gtag records on every event. There is deliberately no `page_path` param: gtag treats `page_path` as a configuration
field, so it would never reach GA4 as a param and would rewrite `page_location` instead. `ClickTracker` listens in the
capture phase, before Next.js starts a client-side navigation, so `page_location` is the page clicked on, not the
destination. Other reserved names are listed in `RESERVED_PARAM_NAMES` and dropped by `buildEventParams`.

| Event                | Params                                                                                                                                                               | Fires on                                                                                                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `menu_click`         | `link_id` (`home` / `projects` / `experience` / `education` / `contact`), `link_text` (visible, translated text), `link_url`, `menu_location` (`header`)             | Header menu items.                                                                                                                                                                     |
| `footer_click`       | `link_id` (`home` / `privacy` / `cookie_policy`), `link_url`                                                                                                         | Footer links that are not social or contact links (the name next to ©, the privacy and cookie policy links).                                                                           |
| `language_switch`    | `from_lang`, `to_lang`, `link_url`                                                                                                                                   | The footer language switcher, only on the link to the _other_ language.                                                                                                                |
| `detail_click`       | `item_type` (`project` / `experience` / `education`), `item_id` (e.g. `deskset`, `letgo`, `sdu`), `click_location` (`home` / `list`)                                 | Company logos and project cards' "Details" links on the home page; "Details" links on the project, experience and education list pages.                                                |
| `project_link_click` | `link_id` (`download` / `source`), `item_id` (e.g. `deskset`), `link_url`                                                                                            | The "Download for macOS" and "View on GitHub" buttons on a project detail page.                                                                                                        |
| `article_click`      | `item_id` (e.g. `angular-standalone-components`), `link_url`, `click_location` (`home`)                                                                              | Article links in the "Articles" section on the home page (`constants/articles.ts`).                                                                                                    |
| `social_click`       | `platform` (`github` / `linkedin` / `medium` / `whatsapp` / `email` / `phone` / `webmaster_kitchen`), `click_location` (`footer` / `contact` / `about` / `articles`) | Footer social links, the e-mail and phone links in the contact section, the webmaster.kitchen link in the about section, the "All my articles on Medium" link in the articles section. |
| `skip_link_click`    | –                                                                                                                                                                    | The "skip to content" link (only reachable by keyboard).                                                                                                                               |
| `not_found_click`    | `to_lang`, `link_url`                                                                                                                                                | The "back to home" links on the 404 page.                                                                                                                                              |

No parameter contains personal data: contact and WhatsApp links are identified by `platform` only, never by their URL.

### Covered by GA4 Enhanced Measurement (not sent by this code)

Keep these switched on in GA4 (Admin → Data streams → Enhanced measurement):

| Event           | What it covers here                                                                                                                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page_view`     | First load and client-side navigations ("Page changes based on browser history events").                                                                                                                                        |
| `click`         | Outbound links: company websites in the experience details, the project buttons (in addition to `project_link_click`), the article links (in addition to `article_click`) and the social links (in addition to `social_click`). |
| `file_download` | The course content PDF on the Süleyman Demirel University education page.                                                                                                                                                       |
| `scroll`        | 90% scroll depth.                                                                                                                                                                                                               |

## Consent

GA runs in Google Consent Mode v2, **basic** implementation: gtag.js is not on the page until the visitor presses
"Kabul et" / "Accept" in the cookie banner. Before that no request goes to Google and no `_ga` cookie exists.

- `lib/consent/consent.ts`: the `cookie_consent` cookie (`v1.granted` / `v1.denied`, 6 months, first party) and pure
  helpers. Bump `CONSENT_VERSION` to ask every visitor again (e.g. when a new analytics provider is added).
- `lib/consent/store.ts`: client store (`getConsent`, `setConsent`, `useConsent`, `openConsentPreferences`).
- `lib/analytics/google-analytics.ts`: on accept, sets the consent defaults (all four signals `denied`,
  `wait_for_update: 500`), updates `analytics_storage` to `granted`, runs `config` with Google Signals and ad
  personalisation off and `_ga` cookies limited to 13 months, then adds gtag.js. `ad_storage`, `ad_user_data` and
  `ad_personalization` are never granted: the site has no ads.
- Withdrawal ("Çerez tercihleri" / "Cookie preferences" in the footer, then reject): consent is updated to `denied`,
  `window['ga-disable-G-6JSN30ZXWX']` stops gtag.js on the current page and every `_ga*` cookie is deleted. Hits that
  gtag had already queued before the withdrawal may still be flushed once.
- `trackEvent` returns immediately without consent, so `ClickTracker` sends nothing and writes nothing.
- `components/consent/consent-banner.tsx` is the banner; `app/global-not-found.tsx` loads GA only for visitors who
  already accepted and shows no banner.

If you add a new cookie or analytics provider, update the cookie table in `containers/legal/cookie-policy.tsx`, the
privacy notice in `containers/legal/privacy.tsx`, and bump `CONSENT_VERSION` if it needs consent.

## Adding a tracked element

1. If it needs a new event or param, add it to `EventParamsMap` and `EVENT_NAMES` in `lib/analytics/events.ts`
   and to the catalogue above. Event names are `snake_case`, at most 40 characters; param names `snake_case`;
   values are trimmed to 100 characters. Use stable ids (`link_id: 'home'`) rather than translated text.
2. Spread `trackAttributes` onto the element. It is type-checked against the catalogue and works in server components:

   ```tsx
   import { trackAttributes } from '@lib/analytics/events';

   <Link href={href} {...trackAttributes('detail_click', { item_type: 'experience', item_id: id, click_location: 'list' })}>
   ```

   `NavLink` and `ExternalLink` take the same object through their `track` prop.

3. That's it: `ClickTracker` picks it up. No `onClick` and no `'use client'` needed. If a new param should be
   reportable in GA4, register it as a custom dimension (below).

The rendered HTML looks like `data-track="detail_click" data-track-item-id="letgo" ...`. On a click, the nearest
ancestor with `data-track` wins, so nested tracked elements fire only the innermost event. Pressing Enter on a link
dispatches a `click` too, so keyboard users are tracked the same way. Middle-clicks (`auxclick`) are not tracked.

For events that are not clicks, call `trackEvent(name, params)` from a client component.

### Adding another provider

Implement `AnalyticsProvider` in `lib/analytics/providers.ts` and add it to `providers`. Every event then goes to it as
well. (Vercel Analytics custom events are not used because they require a paid plan.)

## Debugging

- In `npm run dev`, every event is logged to the browser console with `console.debug('[analytics]', ...)`
  (enable the "Verbose" level in Chrome DevTools).
- Open any page with `?analytics_debug=1`. Click events then carry `debug_mode: true` and show up in GA4
  **Admin → DebugView** within seconds. The flag lasts for the tab's session; `?analytics_debug=0` turns it off.
  Page views are not flagged; use the Google Analytics Debugger extension or Tag Assistant if you need those.
- In DevTools → Network, filter by `collect`. Each `g/collect` request has the event name in `en=` and event params as
  `ep.<name>=` (several events may be batched in the request body, one per line).
- Unit tests for the pure helpers: `npm test` (Node 22.18+ for TypeScript type stripping).

## Custom dimensions to register in GA4

Admin → Custom definitions → Create custom dimension, scope **Event**, dimension name = event parameter:

| Event parameter  | Used by                                               |
| ---------------- | ----------------------------------------------------- |
| `link_id`        | `menu_click`, `footer_click`, `project_link_click`    |
| `menu_location`  | `menu_click`                                          |
| `item_type`      | `detail_click`                                        |
| `item_id`        | `detail_click`, `project_link_click`, `article_click` |
| `click_location` | `detail_click`, `social_click`, `article_click`       |
| `platform`       | `social_click`                                        |
| `from_lang`      | `language_switch`                                     |
| `to_lang`        | `language_switch`, `not_found_click`                  |
| `lang`           | all click events                                      |

Optional: `link_text`. `link_url` already maps to GA4's built-in "Link URL" dimension.
Registered dimensions only collect data from the moment they are created.
