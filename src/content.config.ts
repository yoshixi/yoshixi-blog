import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    pubDatetime: z.date(),
    title: z.string(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).default(["others"]),
    hideFromTimeline: z.boolean().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { blog };
