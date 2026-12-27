import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Marked, type Tokens } from 'marked';

/**
 * Blog posts live in content/blog/<slug>/<locale>.md
 * See content/blog/README.md for the frontmatter fields.
 */
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export type FaqItem = { q: string; a: string };
export type TocItem = { id: string; text: string };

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
  category?: string;
  takeaways: string[];
  related: string[];
  readingMinutes: number;
  wordCount: number;
};

export type Post = PostMeta & { html: string; toc: TocItem[]; faq: FaqItem[] };

// Anything that is not a letter (any script), digit, space or hyphen
const NON_WORD = new RegExp('[^\\p{L}\\p{N}\\s-]', 'gu');

/** URL-safe anchor id that keeps Cyrillic letters. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/g, '')
    .replace(NON_WORD, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function renderMarkdown(content: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        let id = slugifyHeading(token.text) || `h-${toc.length}`;
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (token.depth === 2) toc.push({ id, text: token.text.replace(/[*_`]/g, '') });
        return `<h${token.depth} id="${id}">${inner}</h${token.depth}>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const inner = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href);
        const title = token.title ? ` title="${token.title}"` : '';
        const rel = external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${token.href}"${title}${rel}>${inner}</a>`;
      },
      table(this: unknown, token: Tokens.Table) {
        // Wrap tables so they scroll on small screens
        const head = token.header.map((c) => `<th>${md.parseInline(c.text)}</th>`).join('');
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${md.parseInline(c.text)}</td>`).join('')}</tr>`)
          .join('');
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });
  const html = md.parse(content, { async: false }) as string;
  return { html, toc };
}

const asStrings = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);

function readPost(slug: string, locale: string): Post | null {
  const file = path.join(BLOG_DIR, slug, `${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  if (data.draft === true && process.env.NODE_ENV === 'production') return null;
  const wordCount = content.trim().split(/\s+/).length;
  const { html, toc } = renderMarkdown(content);
  const faq: FaqItem[] = Array.isArray(data.faq)
    ? data.faq
        .filter((f: { q?: unknown; a?: unknown }) => f && f.q && f.a)
        .map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) }))
    : [];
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
    keywords: asStrings(data.keywords),
    category: data.category ? String(data.category) : undefined,
    takeaways: asStrings(data.takeaways),
    related: asStrings(data.related),
    readingMinutes: Math.max(1, Math.round(wordCount / 200)),
    wordCount,
    html,
    toc,
    faq,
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

function toMeta(p: Post): PostMeta {
  const meta: Partial<Post> = { ...p };
  delete meta.html;
  delete meta.toc;
  delete meta.faq;
  return meta as PostMeta;
}

export function getPosts(locale: string): PostMeta[] {
  return getPostSlugs()
    .map((slug) => readPost(slug, locale))
    .filter((p): p is Post => p !== null)
    .map(toMeta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Explicit `related` first, then posts sharing the most keywords. */
export function getRelatedPosts(post: PostMeta, limit = 3): PostMeta[] {
  const all = getPosts(post.locale).filter((p) => p.slug !== post.slug);
  const explicit = post.related
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is PostMeta => Boolean(p));
  const kw = new Set(post.keywords.map((k) => k.toLowerCase()));
  const scored = all
    .filter((p) => !explicit.includes(p))
    .map((p) => ({ p, score: p.keywords.filter((k) => kw.has(k.toLowerCase())).length }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .map((x) => x.p);
  return [...explicit, ...scored].slice(0, limit);
}
