import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales } from '@/i18n';
import { getPost, getPostSlugs } from '@/lib/blog';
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost(params.slug, params.locale);
  if (!post) return {};
  return {
    ...pageMetadata({
      locale: params.locale,
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      type: 'article',
      image: post.image?.startsWith('/') ? `${SITE_URL}${post.image}` : post.image,
    }),
    keywords: post.keywords,
  };
}

export default function BlogPostPage({ params }: Props) {
  unstable_setRequestLocale(params.locale);
  const post = getPost(params.slug, params.locale);
  if (!post) notFound();

  const isBg = params.locale === 'bg';
  const url = `${SITE_URL}/${params.locale}/blog/${post.slug}`;
  const imageUrl = post.image?.startsWith('/') ? `${SITE_URL}${post.image}` : post.image;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: params.locale,
    mainEntityOfPage: url,
    url,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'BioLabData', url: SITE_URL },
    keywords: post.keywords.join(', '),
  };

  return (
    <article className="pb-16 lg:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="hero-bg border-b border-neutral-200/70">
        <div className="container-custom pt-12 pb-12 lg:pt-16 lg:pb-14">
          <div className="max-w-3xl">
            <Link
              href={`/${params.locale}/blog`}
              className="text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              {isBg ? 'Блог' : 'Blog'}
            </Link>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-neutral-600 leading-relaxed">{post.description}</p>
            <p className="mt-6 text-sm text-neutral-500">
              <time dateTime={post.date}>{formatDate(post.date, params.locale)}</time>
              {' · '}
              {post.readingMinutes} {isBg ? 'мин. четене' : 'min read'}
              {' · '}
              {post.author}
            </p>
          </div>
        </div>
      </header>

      <div className="container-custom">
        <div className="max-w-3xl">
          {post.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.image}
              alt={post.imageAlt ?? post.title}
              width={1200}
              height={630}
              fetchPriority="high"
              className="mt-10 w-full aspect-[1200/630] object-cover rounded-2xl border border-neutral-200"
            />
          )}

          <div
            className="mt-10 prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary-600 prose-strong:text-neutral-900"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          <aside className="mt-14 rounded-2xl bg-primary-950 text-white p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight">
              {isBg ? 'Нуждаете се от помощ с анализа?' : 'Need help with your analysis?'}
            </h2>
            <p className="mt-3 text-primary-100/80">
              {isBg
                ? 'Първата консултация е безплатна. Отговаряме до 24 часа.'
                : 'The first consultation is free. We reply within 24 hours.'}
            </p>
            <Link
              href={`/${params.locale}/contact`}
              className="mt-6 inline-flex items-center rounded-xl bg-white px-5 py-3 font-medium text-primary-950 hover:bg-primary-50 transition-colors"
            >
              {isBg ? 'Поискай оферта' : 'Get a quote'}
            </Link>
          </aside>
        </div>
      </div>
    </article>
  );
}
