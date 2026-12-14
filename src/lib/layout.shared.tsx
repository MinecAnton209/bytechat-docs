import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { i18n } from "./i18n";
import { appName, gitConfig } from "./shared";

export function baseOptions(
  locale: string = i18n.defaultLanguage,
): BaseLayoutProps {
  return {
    nav: {
      title: appName,
      url: locale === i18n.defaultLanguage ? "/" : `/${locale}`,
    },
    links: [
      {
        type: "main",
        text: locale === "ru" ? "Документация" : "Documentation",
        url: locale === i18n.defaultLanguage ? "/docs" : `/${locale}/docs`,
      },
      {
        type: "main",
        text: locale === "ru" ? "Разработчикам" : "Developers",
        url: locale === i18n.defaultLanguage ? "/docs/developers" : `/${locale}/docs/developers`,
      },
      {
        type: "main",
        text: "FAQ",
        url: locale === i18n.defaultLanguage ? "/docs/faq" : `/${locale}/docs/faq`,
      },
      {
        type: "main",
        text: locale === "ru" ? "Блог" : "Blog",
        url: locale === i18n.defaultLanguage ? "/blog" : `/${locale}/blog`,
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
