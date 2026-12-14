import { type CollectionEntry, getCollection } from "astro:content";
import { i18n } from "./i18n";

export type BlogPost = CollectionEntry<"blog">;

export function postSlug(entry: BlogPost): string {
  return entry.id.split("/").slice(1).join("/");
}

/** Published posts of one language, newest first. */
export async function getPosts(lang: string): Promise<BlogPost[]> {
  const entries = await getCollection("blog", (entry) => !entry.data.draft);
  return entries
    .filter((entry) => entry.id.startsWith(`${lang}/`))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * The post at `slug` in `lang`, falling back to the default language when the
 * translation does not exist yet.
 */
export async function getPost(
  lang: string,
  slug: string,
): Promise<BlogPost | undefined> {
  const entries = await getCollection("blog", (entry) => !entry.data.draft);
  return (
    entries.find((entry) => entry.id === `${lang}/${slug}`) ??
    entries.find((entry) => entry.id === `${i18n.defaultLanguage}/${slug}`)
  );
}

/** Every published post, for static paths. */
export async function getAllPosts(): Promise<BlogPost[]> {
  const entries = await getCollection("blog", (entry) => !entry.data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
