# Security headers

All responses get the headers defined in `next.config.ts` (`headers()`, source `/:path*`):

| Header                      | Value                                                                      |
| --------------------------- | -------------------------------------------------------------------------- |
| `Content-Security-Policy`   | see below                                                                  |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload`                             |
| `X-Content-Type-Options`    | `nosniff`                                                                  |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`                                          |
| `X-Frame-Options`           | `DENY` (and `frame-ancestors 'none'` in the CSP)                           |
| `Permissions-Policy`        | camera, microphone, geolocation, payment, USB, sensors etc. all turned off |

`X-Powered-By` is turned off (`poweredByHeader: false`).

## Content Security Policy

```
default-src 'self';
script-src 'self' 'unsafe-inline' https://*.googletagmanager.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com;
font-src 'self';
connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com;
frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
```

- **Why `'unsafe-inline'` and not a nonce:** Next.js hydrates with inline `<script>` tags (the RSC payload). A nonce
  has to be new on every request, so it would be generated in `proxy.ts` and read in the layout, which makes every page
  dynamic: no static generation, no CDN cache. The site renders no user content, so the XSS risk this would cover is
  small. Hashes are not an option either, because the inline payload changes with every build and page.
- **Google Analytics** (loaded only after cookie consent, see [analytics.md](analytics.md)): `gtag.js` comes from
  `www.googletagmanager.com`, hits go to `region1.google-analytics.com`, `www.google-analytics.com` and
  `*.analytics.google.com`. These are the hosts Google lists for GA4 with a CSP.
- **Vercel Web Analytics** loads `/_vercel/insights/script.js` and sends to `/_vercel/insights/*`: same origin. In
  `next dev` it loads its debug script from `va.vercel-scripts.com`, which is only allowed in development.
- **`next/image`** serves `/_next/image` from the same origin; `data:` covers placeholder images.
- **`style-src 'unsafe-inline'`:** `next/image` and React set `style` attributes.
- **Vercel preview deployments** (`VERCEL_ENV=preview`) also allow the Vercel Toolbar (`vercel.live`). Production does
  not have the toolbar, so these hosts are not in its policy.
- `mailto:`, `tel:` and WhatsApp links are navigations, which CSP does not restrict.

When adding a third-party script, image or API host, add it to the matching directive in `next.config.ts` and check
the browser console for `Content-Security-Policy` errors.

# Share images

Every page has a generated 1200×630 Open Graph / Twitter image (`opengraph-image.tsx` next to its `page.tsx`). The
layout is in `lib/og/image.tsx`, the text per page in `i18n/og-image.ts`. Images are generated at build time.
`i18n/metadata.ts` must not set `openGraph.images` or `twitter.images`: they would override the generated files.
`twitter:image` falls back to the Open Graph image.

The images use Inter (`assets/fonts`, SIL Open Font License), because the font Satori ships with has no glyphs for
ğ, ş, ı, İ.
