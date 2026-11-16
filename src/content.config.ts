import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const PROJECT_CATEGORIES = {
  personal: "Personal Projects",
  cambridge: "Academic Projects @ Cambridge",
  warwick: "Academic Projects @ Warwick",
} as const;

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(
      Object.keys(PROJECT_CATEGORIES) as [
        keyof typeof PROJECT_CATEGORIES,
        ...(keyof typeof PROJECT_CATEGORIES)[],
      ]
    ),
    featured: z.boolean().default(false),
    featuredOrder: z.number().default(0),
    active: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    bullets: z.array(z.string()).optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
          primary: z.boolean().default(false),
        })
      )
      .default([]),
    image: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { posts, pages, projects };
