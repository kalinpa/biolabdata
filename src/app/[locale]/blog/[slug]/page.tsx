import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { ArrowLeft, Calendar } from 'lucide-react';
import prisma from '@/lib/prisma';
import { formatDate } from '@/lib/utils';

export const revalidate = 60;

async function getPost(slug: string) {
  try {
    return await prisma.post.findFirst({
      where: { slug, published: true },
      include: { author: true, tags: true },
    });
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const post = await getPost(slug);

  if (!post) {
    return { title: 'BioLabData' };
  }

  const title = locale === 'bg' ? post.titleBg : post.titleEn;
  const description =
    (locale === 'bg' ? post.excerptBg : post.excerptEn) || undefined;

  return {
    title: `${title} | BioLabData`,
    description,
    alternates: {
      canonical: `/${locale}/blog/${post.slug}`,
      languages: {
        bg: `/bg/blog/${post.slug}`,
        en: `/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      locale: locale === 'bg' ? 'bg_BG' : 'en_US',
      ...(post.image ? { images: [post.image] } : {}),
      ...(post.publishedAt
        ? { publishedTime: post.publishedAt.toISOString() }
        : {}),
    },
  };
}

export default async function BlogPostPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const title = locale === 'bg' ? post.titleBg : post.titleEn;
  const content = locale === 'bg' ? post.contentBg : post.contentEn;

  return (
    <article>
      {/* Hero */}
      <section className="pt-12 pb-12 bg-gradient-to-b from-primary-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-2 text-primary-600 font-medium mb-6 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('backToList')}
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-4">
              {title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
              {post.publishedAt && (
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <time>{formatDate(post.publishedAt, locale)}</time>
                </span>
              )}
              {post.author?.name && <span>{post.author.name}</span>}
              {post.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {post.image && (
              <div className="aspect-video bg-neutral-100 rounded-2xl overflow-hidden mb-10">
                <img
                  src={post.image}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="prose-content space-y-4 text-lg text-neutral-700 leading-relaxed">
              {content
                .split(/\n{2,}/)
                .filter((paragraph) => paragraph.trim())
                .map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph.trim()}
                  </p>
                ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
