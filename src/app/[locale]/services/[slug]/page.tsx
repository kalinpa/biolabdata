import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { orgRef, webPageSchema } from '@/lib/schema';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { Check, ArrowRight } from 'lucide-react';
import { locales } from '@/i18n';
import { getServicePage, getServicePages, getServiceSlugs } from '@/lib/services';
import { getPost } from '@/lib/blog';
import { pageMetadata, SITE_URL } from '@/lib/seo';

interface Props {
  params: { locale: string; slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceSlugs().flatMap((slug) =>
    locales.filter((locale) => getServicePage(slug, locale)).map((locale) => ({ locale, slug }))
  );
}

const abs = (src?: string) => (src?.startsWith('/') ? `${SITE_URL}${src}` : src);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage(params.slug, params.locale);
  if (!page) return {};
  return {
    ...pageMetadata({
      locale: params.locale,
      path: `/services/${page.slug}`,
      title: page.title,
      description: page.description,
      image: abs(page.image),
    }),
    keywords: page.keywords,
  };
}

export default async function ServiceLandingPage({ params }: Props) {
  unstable_setRequestLocale(params.locale);
  const page = getServicePage(params.slug, params.locale);
  if (!page) notFound();

  const { locale } = params;
  const tp = await getTranslations({ locale, namespace: 'process' });
  const isBg = locale === 'bg';
  const L = isBg
    ? {
        home: 'Начало',
        services: 'Услуги',
        cta: 'Поискай безплатна оценка',
        how: 'Как работим',
        trust: ['Отговор до 24 часа', 'Безплатна първа консултация', 'Безплатни ревизии'],
        includes: 'Какво включва',
        toc: 'Съдържание',
        faq: 'Често задавани въпроси',
        related: 'Полезни статии',
        other: 'Други услуги',
        ctaTitle: 'Изпратете ни данните си за безплатна оценка',
        ctaText:
          'Опишете накратко изследването и какво ви трябва. Отговаряме до 24 часа с план на анализа и срок.',
        ctaBtn: 'Изпрати запитване',
      }
    : {
        home: 'Home',
        services: 'Services',
        cta: 'Get a free assessment',
        how: 'How we work',
        trust: ['Reply within 24 hours', 'Free first consultation', 'Free revisions'],
        includes: 'What is included',
        toc: 'Contents',
        faq: 'Frequently asked questions',
        related: 'Useful articles',
        other: 'Other services',
        ctaTitle: 'Send us your data for a free assessment',
        ctaText:
          'Briefly describe your study and what you need. We reply within 24 hours with an analysis plan and a timeline.',
        ctaBtn: 'Send an inquiry',
      };

  const url = `${SITE_URL}/${locale}/services/${page.slug}`;
  const steps = ['step1', 'step2', 'step3', 'step4'].map((k) => ({
    title: tp(`steps.${k}.title`),
    desc: tp(`steps.${k}.desc`),
  }));
  const related = page.related
    .map((s) => getPost(s, locale))
    .filter((p): p is NonNullable<ReturnType<typeof getPost>> => Boolean(p));
  const others = getServicePages(locale).filter((p) => p.slug !== page.slug);

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.h1,
      serviceType: page.serviceType,
      description: page.description,
      url,
      inLanguage: locale,
      areaServed: { '@type': 'Country', name: isBg ? 'България' : 'Bulgaria' },
      availableLanguage: ['bg', 'en'],
      provider: orgRef,
      ...(page.includes.length
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: L.includes,
              itemListElement: page.includes.map((name) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name },
              })),
            },
          }
        : {}),
    },
    {
      ...webPageSchema({ locale, path: `/services/${page.slug}`, name: page.h1, description: page.description }),
      mainEntity: { '@id': `${url}#service` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.home, item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: L.services, item: `${SITE_URL}/${locale}/services` },
        { '@type': 'ListItem', position: 3, name: page.name, item: url },
      ],
    },
  ];
  if (page.faq.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map((f) => ({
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
        <div className="container-custom pt-12 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-16">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
                <Link href={`/${locale}`} className="hover:text-primary-700">
                  {L.home}
                </Link>
                <span className="mx-2">/</span>
                <Link href={`/${locale}/services`} className="font-medium text-primary-600 hover:text-primary-700">
                  {L.services}
                </Link>
              </nav>
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
                {page.h1}
              </h1>
              <p className="mt-5 text-lg text-neutral-600 leading-relaxed">{page.lead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={`/${locale}/contact`} className="btn-primary">
                  {L.cta}
                </Link>
                <a href="#process" className="btn-secondary">
                  {L.how}
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
                {L.trust.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {page.includes.length > 0 && (
              <section aria-labelledby="includes" className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7 shadow-sm">
                <h2 id="includes" className="text-base font-semibold text-neutral-900">
                  {L.includes}
                </h2>
                <ul className="mt-4 space-y-3 text-[15px] text-neutral-700">
                  {page.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-0.5 w-5 h-5 flex-shrink-0 text-primary-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </header>

      <div className="container-custom">
        <div className="lg:grid lg:grid-cols-[minmax(0,48rem)_16rem] lg:gap-16">
          <div className="min-w-0">
            {page.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={page.image}
                alt={page.imageAlt ?? page.h1}
                width={1600}
                height={700}
                className="mt-10 w-full aspect-[16/7] object-cover rounded-2xl border border-neutral-200 bg-neutral-100"
              />
            )}

            <div
              className="post-body mt-10 prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:scroll-mt-28 prose-a:text-primary-600 prose-a:underline-offset-2 prose-strong:text-neutral-900 prose-table:text-base prose-th:text-left"
              dangerouslySetInnerHTML={{ __html: page.html }}
            />
          </div>

          {page.toc.length > 2 && (
            <aside className="hidden lg:block">
              <nav aria-label={L.toc} className="sticky top-28 mt-10">
                <p className="text-sm font-semibold text-neutral-900">{L.toc}</p>
                <ol className="mt-4 space-y-2.5 text-sm border-l border-neutral-200">
                  {page.toc.map((h) => (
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

        <section id="process" aria-labelledby="process-title" className="mt-20 scroll-mt-28">
          <h2 id="process-title" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
            {L.how}
          </h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <span className="text-sm font-semibold text-primary-600">{i + 1}</span>
                <h3 className="mt-2 font-semibold text-neutral-900">{s.title}</h3>
                <p className="mt-2 text-[15px] text-neutral-600 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {page.faq.length > 0 && (
          <section aria-labelledby="faq" className="mt-20 max-w-3xl">
            <h2 id="faq" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              {L.faq}
            </h2>
            <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
              {page.faq.map((f) => (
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
                    <img
                      src={r.image}
                      alt={r.imageAlt ?? r.title}
                      loading="lazy"
                      className="aspect-[1200/630] w-full object-cover bg-neutral-100"
                    />
                  )}
                  <div className="p-5">
                    <h3 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section aria-labelledby="other" className="mt-20">
            <h2 id="other" className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              {L.other}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/${locale}/services/${o.slug}`}
                    className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 hover:border-primary-300 transition-colors"
                  >
                    <span>
                      <span className="block font-semibold text-neutral-900 group-hover:text-primary-700">{o.name}</span>
                      <span className="mt-1 block text-[15px] text-neutral-600">{o.summary}</span>
                    </span>
                    <ArrowRight className="mt-1 w-5 h-5 flex-shrink-0 text-neutral-400 group-hover:text-primary-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <aside className="mt-20 rounded-2xl bg-primary-950 text-white p-8 sm:p-10 lg:p-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{L.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl text-primary-100/80">{L.ctaText}</p>
          <Link
            href={`/${locale}/contact`}
            className="mt-6 inline-flex items-center rounded-xl bg-white px-5 py-3 font-medium text-primary-950 hover:bg-primary-50 transition-colors"
          >
            {L.ctaBtn}
          </Link>
        </aside>
      </div>
    </article>
  );
}
