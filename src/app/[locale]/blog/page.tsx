import { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import { Calendar } from 'lucide-react';
import prisma from '@/lib/prisma';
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
    description: t('subtitle'),
  });
}

// Refresh the post list at most once a minute
export const revalidate = 60;

async function getPosts() {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      include: { author: true },
    });
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function BlogPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });
  const posts = await getPosts();

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      {/* Posts Grid */}
      <section className="py-16 lg:py-20">
        <div className="container-custom">
          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article key={post.id} className="card-hover group">
                  {post.image && (
                    <div className="aspect-video bg-neutral-100 overflow-hidden">
                      <img
                        src={post.image}
                        alt={locale === 'bg' ? post.titleBg : post.titleEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-neutral-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      <time>
                        {formatDate(post.publishedAt ?? post.createdAt, locale)}
                      </time>
                    </div>
                    <h2 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {locale === 'bg' ? post.titleBg : post.titleEn}
                    </h2>
                    <p className="text-neutral-600 mb-4 line-clamp-3">
                      {locale === 'bg' ? post.excerptBg : post.excerptEn}
                    </p>
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
                    >
                      {t('readMore')}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-neutral-600">{t('empty')}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
