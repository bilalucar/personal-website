import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true
  },
  // `/` depends on the language cookie and Accept-Language (see proxy.ts).
  async headers() {
    return [
      {
        source: '/',
        headers: [{ key: 'Vary', value: 'Accept-Language, Cookie' }]
      }
    ];
  }
};

export default nextConfig;
