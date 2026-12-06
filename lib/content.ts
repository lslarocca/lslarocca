import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { caseFrontmatterSchema, type CaseEntry } from "./schema";

const CASES_DIR = path.join(process.cwd(), "content", "cases");

export function getAllCases(): CaseEntry[] {
  if (!fs.existsSync(CASES_DIR)) return [];

  const files = fs.readdirSync(CASES_DIR).filter((f) => f.endsWith(".mdx"));

  const entries = files.map((file) => {
    const raw = fs.readFileSync(path.join(CASES_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const parsed = caseFrontmatterSchema.parse(data);
    const slug = parsed.slug ?? file.replace(/\.mdx$/, "");
    return { ...parsed, slug, content } satisfies CaseEntry;
  });

  return entries
    .filter((e) => !e.draft)
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getCaseBySlug(slug: string): CaseEntry | undefined {
  return getAllCases().find((c) => c.slug === slug);
}

export function getFeaturedCases(): CaseEntry[] {
  return getAllCases().filter((c) => c.featured);
}
