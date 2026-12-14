import { defineCollection, z } from "astro:content";
import { metaLoader, pageLoader } from "@fumadocs/astro/loaders";
import { glob } from "astro/loaders";

export const collections = {
  docs: defineCollection({ loader: pageLoader() }),
  meta: defineCollection({ loader: metaLoader() }),
  blog: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./content/blog" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      author: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().default(false),
    }),
  }),
};
