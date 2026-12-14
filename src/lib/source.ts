import { getCollection } from "astro:content";
import { toFumadocsSource } from "@fumadocs/astro/source";
import { llms, loader } from "fumadocs-core/source";
import { i18n } from "./i18n";
import { docsRoute } from "./shared";

export const source = loader({
  i18n,
  source: toFumadocsSource(
    await getCollection("docs"),
    await getCollection("meta"),
  ),
  baseUrl: docsRoute,
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
