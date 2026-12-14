import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const sitemap = site ? `Sitemap: ${new URL('/sitemap.xml', site)}` : '';

  return new Response(`User-agent: *
Allow: /
${sitemap}
`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
