import { Icon } from "@iconify/react";
import bookIcon from "@iconify-icons/solar/book-bold";
import codeIcon from "@iconify-icons/solar/code-bold";
import penIcon from "@iconify-icons/solar/pen-bold";
import questionIcon from "@iconify-icons/solar/question-circle-bold";

const tile =
  "flex size-5 shrink-0 items-center justify-center rounded-md text-white";

export function DocsIcon() {
  return (
    <span className={`${tile} bg-[#7c3aed]`}>
      <Icon icon={bookIcon} width={13} height={13} aria-hidden="true" />
    </span>
  );
}

export function CodeIcon() {
  return (
    <span className={`${tile} bg-[#4f46e5]`}>
      <Icon icon={codeIcon} width={13} height={13} aria-hidden="true" />
    </span>
  );
}

export function QuestionIcon() {
  return (
    <span className={`${tile} bg-[#db2777]`}>
      <Icon icon={questionIcon} width={13} height={13} aria-hidden="true" />
    </span>
  );
}

export function PenIcon() {
  return (
    <span className={`${tile} bg-[#9333ea]`}>
      <Icon icon={penIcon} width={13} height={13} aria-hidden="true" />
    </span>
  );
}

export function areaIcon(url: string) {
  if (url.endsWith("/developers")) return <CodeIcon />;
  if (url.endsWith("/faq")) return <QuestionIcon />;
  if (url.endsWith("/blog")) return <PenIcon />;
  return <DocsIcon />;
}
