import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { renderMarkdown, type FaqItem, type TocItem } from '@/lib/blog';

/** Free tools (calculators). Page text lives in content/tools/<slug>/<locale>.md. */
export type ToolPage = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  lead: string;
  keywords: string[];
  related: string[];
  updated: string;
  html: string;
  toc: TocItem[];
  faq: FaqItem[];
};

export const TOOL_SLUGS = ['sample-size', 'statistical-test'] as const;

export function getTool(slug: string, locale: string): ToolPage | null {
  const file = path.join(process.cwd(), 'content', 'tools', slug, `${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const { html, toc } = renderMarkdown(content);
  const list = (v: unknown) => (Array.isArray(v) ? v.map(String) : []);
  return {
    slug,
    title: String(data.title ?? slug),
    h1: String(data.h1 ?? data.title ?? slug),
    description: String(data.description ?? ''),
    lead: String(data.lead ?? ''),
    keywords: list(data.keywords),
    related: list(data.related),
    updated: String(data.updated ?? ''),
    html,
    toc,
    faq: Array.isArray(data.faq)
      ? data.faq.filter((f: { q?: unknown; a?: unknown }) => f?.q && f?.a).map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) }))
      : [],
  };
}
