import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

/**
 * Blog posts live in content/blog/<slug>/<locale>.md
 * Frontmatter: title, description, date (YYYY-MM-DD), author, image, imageAlt, keywords[], draft?
 */
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export type PostMeta = {
  slug: string;
  locale: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  image?: string;
  imageAlt?: string;
  keywords: string[];
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

function readPost(slug: string, locale: string): Post | null {
  const file = path.join(BLOG_DIR, slug, `${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  if (data.draft === true && process.env.NODE_ENV === 'production') return null;
  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    locale,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date: String(data.date ?? ''),
    updated: data.updated ? String(data.updated) : undefined,
    author: String(data.author ?? 'BioLabData'),
    image: data.image ? String(data.image) : undefined,
    imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

export function getPost(slug: string, locale: string): Post | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return readPost(slug, locale);
}

export function getPosts(locale: string): PostMeta[] {
  return getPostSlugs()
    .map((slug) => readPost(slug, locale))
    .filter((p): p is Post => p !== null)
    .map(({ html: _html, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
