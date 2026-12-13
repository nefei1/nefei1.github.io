import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: "./src/content/projects",
  }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    summary: z.string().min(40).max(220),
    description: z.string().min(80),
    category: z.string().min(1),
    order: z.number().int().positive(),
    featured: z.boolean(),
    repositoryUrl: z
      .string()
      .url()
      .refine((value) => new URL(value).hostname === "github.com"),
    statusLabel: z.enum(["Experimental · active development", "Open-source application"]),
    technologies: z.array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
      }),
    ),
    heroImage: z.string().optional(),
    socialImage: z.string().optional(),
  }),
});

export const collections = { projects };
