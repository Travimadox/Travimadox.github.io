import type { APIRoute } from 'astro';

// Sitemaps for separately deployed project pages under this host (robots.txt is only read at the root).
const projectSitemaps = ['https://travimadox.github.io/sana-map-page/sitemap.xml'];

export const GET: APIRoute = ({ site }) => {
  const sitemaps = [...(site ? [new URL('/sitemap.xml', site).href] : []), ...projectSitemaps];
  const body = `User-agent: *\nAllow: /\n${sitemaps.map((s) => `Sitemap: ${s}\n`).join('')}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
