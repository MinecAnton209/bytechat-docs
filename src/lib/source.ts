import { getCollection } from "astro:content";
import { toFumadocsSource } from "@fumadocs/astro/source";
import { createGetUrl, llms, loader } from "fumadocs-core/source";
import { i18n } from "./i18n";
import { withBase } from "./base";
import { docsRoute } from "./shared";

// The loader puts the locale before the base URL, so the deployment base has
// to be applied to its finished URLs instead of inside `baseUrl`.
const getUrl = createGetUrl(docsRoute, i18n);

export const source = loader({
  i18n,
  source: toFumadocsSource(
    await getCollection("docs"),
    await getCollection("meta"),
  ),
  baseUrl: docsRoute,
  url: (slugs, locale) => withBase(getUrl(slugs, locale)),
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
