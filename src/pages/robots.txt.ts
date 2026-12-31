import type { APIRoute } from 'astro';

// Generated so the sitemap URL follows SITE.url in src/site.config.ts.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);
