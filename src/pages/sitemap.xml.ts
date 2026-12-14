import type { APIRoute } from 'astro';
import { source } from '@/lib/source';
import { getAllPosts, postSlug } from '@/lib/blog';
import { i18n } from '@/lib/i18n';
import { localePath } from '@/lib/base';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.origin ?? '';
  const urls: string[] = [];

  for (const lang of i18n.languages) {
    const prefix = localePath(lang, '');
    urls.push(`${prefix}/`, `${prefix}/blog`);
    for (const page of source.getPages(lang)) urls.push(page.url);
    for (const post of await getAllPosts()) {
      if (post.id.startsWith(`${lang}/`)) urls.push(`${prefix}/blog/${postSlug(post)}`);
    }
  }

  const entries = [...new Set(urls)]
    .map((url) => `  <url><loc>${origin}${url}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
