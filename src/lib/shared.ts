import { createGetUrl } from "fumadocs-core/source";
import { withBase } from "./base";
import { i18n } from "./i18n";

export const appName = "ByteChat";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";

export const gitConfig = {
  user: "MinecAnton209",
  repo: "bytechat-docs",
  branch: "master",
};

const getImageUrl = createGetUrl(docsImageRoute, i18n);

export function getPageImageUrl(
  page: { slugs: string[]; locale?: string },
  locale?: string,
) {
  const segments = [...page.slugs, "image.webp"];

  return { segments, url: withBase(getImageUrl(segments, locale)) };
}
