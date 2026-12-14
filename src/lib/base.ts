import { i18n } from "./i18n";

/** Astro's BASE_URL always ends with a slash; drop it so joins stay simple. */
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (path: string) => `${basePath}${path}`;

/** Locale-prefixed path that already carries the deployment base. */
export function localePath(lang: string, path = "/") {
  const locale = lang === i18n.defaultLanguage ? "" : `/${lang}`;
  return withBase(`${locale}${path}`);
}
