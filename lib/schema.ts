import { z } from "zod";

export const caseType = z.enum(["case", "projeto", "open-source", "artigo"]);

export const caseFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string().optional(),
  type: caseType,
  summary: z.string(),
  role: z.string().optional(),
  period: z.string().optional(),
  stack: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  cover: z.string().nullable().optional(),
  gallery: z.array(z.string()).default([]),
  links: z
    .object({
      live: z.string().url().nullable().optional(),
      repo: z.string().url().nullable().optional(),
    })
    .default({}),
  metrics: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .default([]),
  draft: z.boolean().default(false),
});

export type CaseFrontmatter = z.infer<typeof caseFrontmatterSchema>;

export type CaseEntry = CaseFrontmatter & {
  slug: string;
  content: string;
};
