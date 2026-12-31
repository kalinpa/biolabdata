import PageSchema from '@/components/PageSchema';
import { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import { getPosts } from '@/lib/blog';
import { formatDate } from '@/lib/utils';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blog' });

  return pageMetadata({
    locale,
    path: '/blog',
    title: t('title'),
    description: (await getTranslations({ locale, namespace: 'seo' }))('blog'),
  });
}

export default async function BlogPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });
  const posts = getPosts(locale);

  return (
    <>
      <PageSchema locale={locale} page="blog" />
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      <section className="py-16 lg:py-20">
        <div className="container-custom">
          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/${locale}/blog/${post.slug}`}
                  className="group card-hover overflow-hidden flex flex-col"
                >
                  {post.image && (
                    <div className="aspect-[1200/630] bg-neutral-100 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image}
                        alt={post.imageAlt ?? post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-sm text-neutral-500">
                      <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                      {' · '}
                      {post.readingMinutes} {locale === 'bg' ? 'мин.' : 'min'}
                    </p>
                    <h2 className="mt-3 text-xl font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-neutral-600 line-clamp-3">{post.description}</p>
                    <span className="mt-auto pt-5 text-primary-600 font-medium">{t('readMore')}</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-lg text-neutral-600">{t('empty')}</p>
          )}
        </div>
      </section>
    </>
  );
}
