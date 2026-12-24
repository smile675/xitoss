// robots.txt (WEBSITE_SPEC §3). Only Cloudflare's build of master is the live site: it allows
// crawling and points to the sitemap. Every other build blocks crawlers, matching the
// noindex meta tag those builds already carry (DEVELOPMENT_GUIDE §12.3).
import type { APIRoute } from 'astro';
import { isProductionBuild } from '../lib/env';

export const GET: APIRoute = ({ site }) => {
  const body = isProductionBuild()
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
