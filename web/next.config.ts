import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@circleup/design-tokens', '@circleup/api'],
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        // Keep review builds unindexed; this is not an access-control mechanism.
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
        // Public-only release: revisit before enabling microphone, camera or location features.
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }, ...['/login', '/register', '/forgot-password', '/verify-email', '/reset-password', '/account'].map(source => ({ source, headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }, { key: 'Cache-Control', value: 'private, no-store' }] }))];
  },
};
export default config;
