import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

/** Vercel preview deployments inject the Vercel Toolbar (vercel.live); production does not. */
const isVercelPreview = process.env.VERCEL_ENV === 'preview';

/**
 * Content Security Policy; the reasoning for each source is in docs/security.md.
 *
 * `script-src` allows `'unsafe-inline'` instead of a nonce: a nonce must be
 * new on every request, which makes every page dynamic and turns off static
 * generation. Next.js needs inline scripts to hydrate (the RSC payload), and
 * no user content is rendered on the site.
 */
const csp = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    // Google Analytics (gtag.js), loaded only after cookie consent.
    'https://*.googletagmanager.com',
    // React's dev tools need eval; production builds do not.
    ...(isDev ? ["'unsafe-eval'", 'https://va.vercel-scripts.com'] : []),
    ...(isVercelPreview ? ['https://vercel.live'] : [])
  ],
  'style-src': ["'self'", "'unsafe-inline'", ...(isVercelPreview ? ['https://vercel.live'] : [])],
  'img-src': [
    "'self'",
    'data:',
    'blob:',
    'https://*.google-analytics.com',
    'https://*.googletagmanager.com',
    ...(isVercelPreview ? ['https://vercel.live', 'https://vercel.com'] : [])
  ],
  'font-src': ["'self'", ...(isVercelPreview ? ['https://vercel.live', 'https://assets.vercel.com'] : [])],
  'connect-src': [
    "'self'",
    // GA4 sends hits to region1.google-analytics.com, www.google-analytics.com, *.analytics.google.com.
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    'https://*.googletagmanager.com',
    ...(isDev ? ['https://va.vercel-scripts.com'] : []),
    ...(isVercelPreview ? ['https://vercel.live', 'wss://ws-us3.pusher.com'] : [])
  ],
  'frame-src': isVercelPreview ? ['https://vercel.live'] : ["'none'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"]
};

const contentSecurityPolicy = Object.entries(csp)
  .map(([directive, sources]) => `${directive} ${sources.join(' ')}`)
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  {
    key: 'Permissions-Policy',
    value: [
      'camera=()',
      'microphone=()',
      'geolocation=()',
      'payment=()',
      'usb=()',
      'serial=()',
      'bluetooth=()',
      'magnetometer=()',
      'gyroscope=()',
      'accelerometer=()',
      'display-capture=()',
      'browsing-topics=()'
    ].join(', ')
  }
];

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  }
};

export default nextConfig;
