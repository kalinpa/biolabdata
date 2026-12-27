import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { renderMarkdown, type FaqItem, type TocItem } from '@/lib/blog';

/**
 * Service landing pages live in content/services/<slug>/<locale>.md.
 * Each page targets one search intent (e.g. "statistics for a dissertation").
 * See content/services/README.md for the frontmatter fields.
 */
const DIR = path.join(process.cwd(), 'content', 'services');

export type ServicePageMeta = {
  slug: string;
  locale: string;
  /** <title> and OpenGraph title */
  title: string;
  /** Visible H1 */
  h1: string;
  description: string;
  /** Lead paragraph under the H1 */
  lead: string;
  /** Short name for cards, menus and breadcrumbs */
  name: string;
  /** One-line summary for cards */
  summary: string;
  serviceType: string;
  keywords: string[];
  includes: string[];
  related: string[];
  image?: string;
  imageAlt?: string;
  order: number;
  updated: string;
};

export type ServicePage = ServicePageMeta & { html: string; toc: TocItem[]; faq: FaqItem[] };

const asStrings = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);

function read(slug: string, locale: string): ServicePage | null {
  const file = path.join(DIR, slug, `${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const { html, toc } = renderMarkdown(content);
  const faq: FaqItem[] = Array.isArray(data.faq)
    ? data.faq
        .filter((f: { q?: unknown; a?: unknown }) => f && f.q && f.a)
        .map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) }))
    : [];
  const title = String(data.title ?? slug);
  return {
    slug,
    locale,
    title,
    h1: String(data.h1 ?? title),
    description: String(data.description ?? ''),
    lead: String(data.lead ?? data.description ?? ''),
    name: String(data.name ?? title),
    summary: String(data.summary ?? data.description ?? ''),
    serviceType: String(data.serviceType ?? data.name ?? title),
    keywords: asStrings(data.keywords),
    includes: asStrings(data.includes),
    related: asStrings(data.related),
    image: data.image ? String(data.image) : undefined,
    imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
    order: Number(data.order ?? 99),
    updated: String(data.updated ?? ''),
    html,
    toc,
    faq,
  };
}

export function getServiceSlugs(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

export function getServicePage(slug: string, locale: string): ServicePage | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return read(slug, locale);
}

export function getServicePages(locale: string): ServicePageMeta[] {
  return getServiceSlugs()
    .map((slug) => read(slug, locale))
    .filter((p): p is ServicePage => p !== null)
    .map((p) => {
      const meta: Partial<ServicePage> = { ...p };
      delete meta.html;
      delete meta.toc;
      delete meta.faq;
      return meta as ServicePageMeta;
    })
    .sort((a, b) => a.order - b.order);
}
