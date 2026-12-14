import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";
import { localePath } from "./base";
import { i18n } from "./i18n";
import { CodeIcon, DocsIcon, PenIcon, QuestionIcon } from "@/components/area-icons";

export function baseOptions(locale: string = i18n.defaultLanguage): BaseLayoutProps {
  const ru = locale === "ru";
  const prefix = localePath(locale, "");

  return {
    nav: {
      title: appName,
      url: `${prefix}/`,
    },
    links: [
      {
        type: "main",
        text: ru ? "Документация" : "Documentation",
        description: ru ? "Руководства по мессенджеру" : "Guides for the messenger",
        url: `${prefix}/docs`,
        icon: <DocsIcon />,
      },
      {
        type: "main",
        text: ru ? "Разработчикам" : "Developers",
        description: ru ? "Публичный API и справка" : "Public API and reference",
        url: `${prefix}/docs/developers`,
        icon: <CodeIcon />,
      },
      {
        type: "main",
        text: "FAQ",
        description: ru ? "Короткие ответы на частые вопросы" : "Short answers to common questions",
        url: `${prefix}/docs/faq`,
        icon: <QuestionIcon />,
      },
      {
        type: "main",
        text: ru ? "Блог" : "Blog",
        description: ru ? "Новости и заметки" : "News and notes",
        url: `${prefix}/blog`,
        icon: <PenIcon />,
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
