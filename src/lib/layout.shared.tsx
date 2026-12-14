import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";
import { i18n } from "./i18n";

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
        text: locale === "ru" ? "Блог" : "Blog",
        url: locale === i18n.defaultLanguage ? "/blog" : `/${locale}/blog`,
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
