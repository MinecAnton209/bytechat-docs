import type { APIRoute, GetStaticPaths } from "astro";
import { i18n } from "@/lib/i18n";
import { docsLlms } from "@/lib/source";

export const prerender = true;

export const getStaticPaths = (async () => {
  const paths = new Map<string, string>();
  for (const lang of i18n.languages) {
    for (const path of await docsLlms.files(lang)) {
      if (!paths.has(path)) paths.set(path, lang);
    }
  }
  return [...paths].map(([path, lang]) => ({
    params: { path: decodeURI(path.slice(1)) },
    props: { lang },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params, props }) => {
  const content = await docsLlms.serve(`/${params.path}`, props.lang);
  return content ?? new Response("Not found", { status: 404 });
};
