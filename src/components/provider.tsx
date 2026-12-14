import { navigate } from "astro:transitions/client";
import type { ReactNode } from "react";
import { RootProvider } from "fumadocs-ui/provider/astro";
import { i18nProvider } from "fumadocs-ui/i18n";
import { translations } from "@/lib/i18n";
import SearchDialog from "@/components/search";

export interface ProviderProps {
  /** Locale of the current route. */
  lang: string;
  /** `Astro.url.pathname` */
  pathname: string;
  /** `Astro.params` */
  params: Record<string, string | undefined>;
  children?: ReactNode;
}

export function Provider({ lang, pathname, params, children }: ProviderProps) {
  return (
    <RootProvider
      pathname={pathname}
      params={params}
      navigate={navigate}
      i18n={i18nProvider(translations, lang)}
      search={{ SearchDialog }}
    >
      {children}
    </RootProvider>
  );
}

export function ContentProvider({
  lang,
  pathname,
  params,
  children,
}: ProviderProps) {
  return (
    <RootProvider
      pathname={pathname}
      params={params}
      navigate={navigate}
      i18n={i18nProvider(translations, lang)}
      theme={{ enabled: false }}
      search={{ enabled: false }}
    >
      {children}
    </RootProvider>
  );
}
