import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import SampleSizeCalculator from '@/components/tools/SampleSizeCalculator';
import JsonLd from '@/components/JsonLd';
import { getTool } from '@/lib/tools';
import { getPost } from '@/lib/blog';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { orgRef, webPageSchema } from '@/lib/schema';

const SLUG = 'sample-size';
const PATH = `/tools/${SLUG}`;

export function generateMetadata({ params: { locale } }: { params: { locale: string } }): Metadata {
  const tool = getTool(SLUG, locale);
  if (!tool) return {};
  return {
    ...pageMetadata({ locale, path: PATH, title: tool.title, description: tool.description }),
    keywords: tool.keywords,
  };
}

export default function SampleSizePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const tool = getTool(SLUG, locale);
  if (!tool) notFound();
  const isBg = locale === 'bg';
  const L = isBg
    ? { home: 'Начало', tools: 'Безплатни инструменти', faq: 'Често задавани въпроси', related: 'Прочетете още' }
    : { home: 'Home', tools: 'Free tools', faq: 'Frequently asked questions', related: 'Further reading' };
  const url = `${SITE_URL}/${locale}${PATH}`;
  const related = tool.related
    .map((s) => getPost(s, locale))
    .filter((p): p is NonNullable<ReturnType<typeof getPost>> => Boolean(p));

  const jsonLd: Record<string, unknown>[] = [
    {
      ...webPageSchema({ locale, path: PATH, name: tool.h1, description: tool.description }),
      mainEntity: { '@id': `${url}#app` },
      dateModified: tool.updated,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: tool.h1,
      url,
      description: tool.description,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      inLanguage: locale,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: orgRef,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.home, item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: tool.h1, item: url },
      ],
    },
  ];
  if (tool.faq.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  return (
    <article className="pb-16 lg:pb-24">
      <JsonLd data={jsonLd} />
      <header className="hero-bg border-b border-neutral-200/70">
        <div className="container-custom pt-12 pb-10 lg:pt-16 lg:pb-12">
          <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
            <Link href={`/${locale}`} className="hover:text-primary-700">
              {L.home}
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-primary-600">{L.tools}</span>
          </nav>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
            {tool.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-neutral-600 leading-relaxed">{tool.lead}</p>
        </div>
      </header>

      <div className="container-custom">
        <section aria-label={tool.h1} className="mt-10">
          <SampleSizeCalculator locale={locale} />
        </section>

        <div className="mt-16 max-w-3xl">
          <div
            className="post-body prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:scroll-mt-28 prose-a:text-primary-600 prose-a:underline-offset-2 prose-strong:text-neutral-900 prose-table:text-base prose-th:text-left"
            dangerouslySetInnerHTML={{ __html: tool.html }}
          />
        </div>

        {tool.faq.length > 0 && (
          <section aria-labelledby="faq" className="mt-20 max-w-3xl">
            <h2 id="faq" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              {L.faq}
            </h2>
            <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
              {tool.faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer items-start justify-between gap-6 font-medium text-neutral-900 list-none">
                    <h3 className="font-medium">{f.q}</h3>
                    <span className="mt-0.5 text-neutral-400 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-neutral-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-20">
            <h2 id="related" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              {L.related}
            </h2>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link key={r.slug} href={`/${locale}/blog/${r.slug}`} className="group card-hover overflow-hidden flex flex-col">
                  {r.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.image} alt={r.imageAlt ?? r.title} loading="lazy" className="aspect-[1200/630] w-full object-cover bg-neutral-100" />
                  )}
                  <div className="p-5">
                    <h3 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">{r.title}</h3>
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
