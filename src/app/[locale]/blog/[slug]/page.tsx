import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { orgRef, websiteRef, webPageSchema } from '@/lib/schema';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales } from '@/i18n';
import { getPost, getPostSlugs, getRelatedPosts } from '@/lib/blog';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

interface Props {
  params: { locale: string; slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().flatMap((slug) =>
    locales.filter((locale) => getPost(slug, locale)).map((locale) => ({ locale, slug }))
  );
}

const abs = (src?: string) => (src?.startsWith('/') ? `${SITE_URL}${src}` : src);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost(params.slug, params.locale);
  if (!post) return {};
  const meta = pageMetadata({
    locale: params.locale,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    type: 'article',
    image: abs(post.image),
  });
  return {
    ...meta,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.keywords,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  unstable_setRequestLocale(params.locale);
  const post = getPost(params.slug, params.locale);
  if (!post) notFound();

  const isBg = params.locale === 'bg';
  const L = isBg
    ? {
        blog: 'Блог',
        home: 'Начало',
        read: 'мин. четене',
        updated: 'Обновена',
        summary: 'Накратко',
        toc: 'Съдържание',
        faq: 'Често задавани въпроси',
        related: 'Прочетете още',
        ctaTitle: 'Нуждаете се от помощ с анализа?',
        ctaText: 'Първата консултация е безплатна. Отговаряме до 24 часа.',
        cta: 'Поискай оферта',
      }
    : {
        blog: 'Blog',
        home: 'Home',
        read: 'min read',
        updated: 'Updated',
        summary: 'Key takeaways',
        toc: 'Contents',
        faq: 'Frequently asked questions',
        related: 'Read next',
        ctaTitle: 'Need help with your analysis?',
        ctaText: 'The first consultation is free. We reply within 24 hours.',
        cta: 'Get a quote',
      };

  const url = `${SITE_URL}/${params.locale}/blog/${post.slug}`;
  const related = getRelatedPosts(post);

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: params.locale,
      '@id': `${url}#article`,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      isPartOf: websiteRef,
      url,
      wordCount: post.wordCount,
      ...(post.image ? { image: [abs(post.image)] } : {}),
      ...(post.category ? { articleSection: post.category } : {}),
      keywords: post.keywords.join(', '),
      author: { '@type': 'Person', name: post.author, worksFor: orgRef },
      publisher: orgRef,
    },
    webPageSchema({ locale: params.locale, path: `/blog/${post.slug}`, name: post.title, description: post.description }),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.home, item: `${SITE_URL}/${params.locale}` },
        { '@type': 'ListItem', position: 2, name: L.blog, item: `${SITE_URL}/${params.locale}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return (
    <article className="pb-16 lg:pb-24">
      <JsonLd data={jsonLd} />

      <header className="hero-bg border-b border-neutral-200/70">
        <div className="container-custom pt-12 pb-12 lg:pt-16 lg:pb-14">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
              <Link href={`/${params.locale}`} className="hover:text-primary-700">
                {L.home}
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/${params.locale}/blog`} className="font-medium text-primary-600 hover:text-primary-700">
                {L.blog}
              </Link>
            </nav>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-neutral-600 leading-relaxed">{post.description}</p>
            <p className="mt-6 text-sm text-neutral-500">
              <time dateTime={post.date}>{formatDate(post.date, params.locale)}</time>
              {post.updated && (
                <>
                  {' · '}
                  {L.updated} <time dateTime={post.updated}>{formatDate(post.updated, params.locale)}</time>
                </>
              )}
              {' · '}
              {post.readingMinutes} {L.read}
              {' · '}
              {post.author}
            </p>
          </div>
        </div>
      </header>

      <div className="container-custom">
        <div className="lg:grid lg:grid-cols-[minmax(0,48rem)_16rem] lg:gap-16">
          <div className="min-w-0">
            {post.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.image}
                alt={post.imageAlt ?? post.title}
                width={1600}
                height={840}
                fetchPriority="high"
                className="mt-10 w-full aspect-[1200/630] object-cover rounded-2xl border border-neutral-200"
              />
            )}

            {post.takeaways.length > 0 && (
              <section aria-labelledby="takeaways" className="mt-10 rounded-2xl border border-primary-100 bg-primary-50/60 p-6 sm:p-8">
                <h2 id="takeaways" className="text-lg font-semibold text-neutral-900">
                  {L.summary}
                </h2>
                <ul className="mt-4 space-y-2.5 text-neutral-700">
                  {post.takeaways.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-600 flex-shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {post.toc.length > 2 && (
              <details className="mt-8 lg:hidden rounded-2xl border border-neutral-200 p-5">
                <summary className="font-semibold text-neutral-900 cursor-pointer">{L.toc}</summary>
                <ol className="mt-3 space-y-2 text-sm">
                  {post.toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-neutral-600 hover:text-primary-700">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div
              className="post-body mt-10 prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:scroll-mt-28 prose-a:text-primary-600 prose-a:underline-offset-2 prose-strong:text-neutral-900 prose-table:text-base prose-th:text-left"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            {post.faq.length > 0 && (
              <section aria-labelledby="faq" className="mt-14">
                <h2 id="faq" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
                  {L.faq}
                </h2>
                <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                  {post.faq.map((f) => (
                    <details key={f.q} className="group py-5">
                      <summary className="flex cursor-pointer items-start justify-between gap-6 font-medium text-neutral-900 list-none">
                        <span>{f.q}</span>
                        <span className="mt-0.5 text-neutral-400 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                      </summary>
                      <p className="mt-3 text-neutral-600 leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <aside className="mt-14 rounded-2xl bg-primary-950 text-white p-8 sm:p-10">
              <h2 className="text-2xl font-semibold tracking-tight">{L.ctaTitle}</h2>
              <p className="mt-3 text-primary-100/80">{L.ctaText}</p>
              <Link
                href={`/${params.locale}/contact`}
                className="mt-6 inline-flex items-center rounded-xl bg-white px-5 py-3 font-medium text-primary-950 hover:bg-primary-50 transition-colors"
              >
                {L.cta}
              </Link>
            </aside>
          </div>

          {post.toc.length > 2 && (
            <aside className="hidden lg:block">
              <nav aria-label={L.toc} className="sticky top-28 mt-10">
                <p className="text-sm font-semibold text-neutral-900">{L.toc}</p>
                <ol className="mt-4 space-y-2.5 text-sm border-l border-neutral-200">
                  {post.toc.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-neutral-500 hover:border-primary-600 hover:text-primary-700"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          )}
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-20">
            <h2 id="related" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              {L.related}
            </h2>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${params.locale}/blog/${r.slug}`}
                  className="group card-hover overflow-hidden flex flex-col"
                >
                  {r.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={r.image}
                      alt={r.imageAlt ?? r.title}
                      loading="lazy"
                      className="aspect-[1200/630] w-full object-cover bg-neutral-100"
                    />
                  )}
                  <div className="p-5">
                    <p className="text-sm text-neutral-500">
                      {r.readingMinutes} {L.read}
                    </p>
                    <h3 className="mt-2 font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
