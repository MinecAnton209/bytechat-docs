import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { generateOGImage } from "fumadocs-ui/og/takumi";
import { i18n } from "@/lib/i18n";
import { appName } from "@/lib/shared";
import { source } from "@/lib/source";

export const prerender = true;

// The renderer's default font has no Cyrillic, and Russian titles are prerendered too.
const cyrillicFont = await readFile(join(process.cwd(), "public/fonts/Inter.ttf"));

export const getStaticPaths = (() => {
  const paths = [];
  for (const { language, pages } of source.getLanguages()) {
    for (const page of pages) {
      paths.push({
        params: {
          lang: language === i18n.defaultLanguage ? undefined : language,
          slug: decodeURI(page.slugs.join("/")) || undefined,
        },
        props: { page },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({
  props: { page },
}) => {
  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: appName,
    format: "webp",
    fonts: [cyrillicFont],
  });
};
