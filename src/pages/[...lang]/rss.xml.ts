import type { APIRoute, GetStaticPaths } from "astro";
import { getPosts, postSlug } from "@/lib/blog";
import { i18n } from "@/lib/i18n";
import { localePath } from "@/lib/base";

export const prerender = true;

export const getStaticPaths = (() =>
  i18n.languages.map((lang) => ({
    params: { lang: lang === i18n.defaultLanguage ? undefined : lang },
    props: { lang },
  }))) satisfies GetStaticPaths;

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async ({ props, site }) => {
  const { lang } = props as { lang: string };
  const posts = await getPosts(lang);
  const origin = site?.origin ?? "";
  const prefix = localePath(lang, "");
  const title = lang === "ru" ? "Блог ByteChat" : "ByteChat Blog";
  const description =
    lang === "ru"
      ? "Новости и заметки о ByteChat."
      : "News and notes about ByteChat.";

  const items = posts
    .map((post) => {
      const link = `${origin}${prefix}/blog/${postSlug(post)}`;
      return `<item>
  <title>${escapeXml(post.data.title)}</title>
  <link>${link}</link>
  <guid isPermaLink="true">${link}</guid>
  <pubDate>${post.data.date.toUTCString()}</pubDate>
  <description>${escapeXml(post.data.description)}</description>
  ${(post.data.tags ?? []).map((tag) => `<category>${escapeXml(tag)}</category>`).join('\n  ')}
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escapeXml(title)}</title>
  <link>${origin}${prefix}/blog</link>
  <description>${escapeXml(description)}</description>
  <language>${lang}</language>
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
