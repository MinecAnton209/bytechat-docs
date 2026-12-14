import {
  type SerializedPageTree,
  useFumadocsLoader,
} from "fumadocs-core/source/client";
import type { TOCItemType } from "fumadocs-core/toc";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import {
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { Provider, type ProviderProps } from "@/components/provider";
import { baseOptions } from "@/lib/layout.shared";
import { localePath } from "@/lib/base";
import { i18n } from "@/lib/i18n";
import { CodeIcon, DocsIcon, PenIcon, QuestionIcon } from "@/components/area-icons";

export interface DocsProps extends ProviderProps {
  tree: SerializedPageTree;
  title: string;
  description?: string;
  toc: TOCItemType[];
  markdownUrl: string;
  githubUrl: string;
}

/**
 * The React island of docs pages, the content is passed as children.
 */
export function Docs({
  lang,
  tree,
  title,
  description,
  toc,
  markdownUrl,
  githubUrl,
  children,
  ...props
}: DocsProps) {
  const data = useFumadocsLoader({ tree });
  const ru = lang === "ru";
  const prefix = localePath(lang, "");
  const areaTabs = [
    {
      title: ru ? "Документация" : "Documentation",
      description: ru ? "Руководства по мессенджеру" : "Guides for the messenger",
      url: `${prefix}/docs`,
      icon: <DocsIcon />,
    },
    {
      title: ru ? "Разработчикам" : "Developers",
      description: ru ? "Публичный API и справка" : "Public API and reference",
      url: `${prefix}/docs/developers`,
      icon: <CodeIcon />,
    },
    {
      title: "FAQ",
      description: ru ? "Короткие ответы на частые вопросы" : "Short answers to common questions",
      url: `${prefix}/docs/faq`,
      icon: <QuestionIcon />,
    },
    {
      title: ru ? "Блог" : "Blog",
      description: ru ? "Новости и заметки" : "News and notes",
      url: `${prefix}/blog`,
      icon: <PenIcon />,
    },
  ];

  return (
    <Provider lang={lang} {...props}>
      <DocsLayout {...baseOptions(lang)} links={[]} tree={data.tree} tabs={areaTabs}>
        <DocsPage
          toc={toc}
          tableOfContent={{ style: 'clerk' }}
          tableOfContentPopover={{ style: 'clerk' }}
        >
          <DocsTitle>{title}</DocsTitle>
          <DocsDescription>{description}</DocsDescription>
          <div className="flex flex-row gap-2 items-center border-b -mt-4 pb-6">
            <MarkdownCopyButton markdownUrl={markdownUrl} />
            <ViewOptionsPopover
              markdownUrl={markdownUrl}
              githubUrl={githubUrl}
            />
          </div>
          {children}
        </DocsPage>
      </DocsLayout>
    </Provider>
  );
}
