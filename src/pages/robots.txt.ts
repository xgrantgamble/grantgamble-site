import type { APIRoute } from 'astro';
import { INDEXABLE } from '../data/site';

export const GET: APIRoute = () => {
  const body = INDEXABLE
    ? 'User-agent: *\nAllow: /\n\nSitemap: https://grantgamble.io/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
