import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

export default function config(phase) {
  return {
    // Keep production builds from replacing assets used by the running dev server.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    // Always render <title>, meta description and canonical inside <head>. By default Next streams
    // metadata to the end of <body> for crawlers it does not recognise (e.g. SemrushBot, AhrefsBot),
    // which SEO audit tools then report as missing titles and descriptions.
    htmlLimitedBots: /.*/,
    poweredByHeader: false,
    compress: true,
    async headers() {
      const security = [
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ];
      return [
        { source: '/:path*', headers: security },
        { source: '/:dir(brands|categories|img|mockup-media|photos)/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
      ];
    },
  };
}
