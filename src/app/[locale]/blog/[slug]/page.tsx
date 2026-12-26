import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { unstable_setRequestLocale } from 'next-intl/server';
import prisma from '@/lib/prisma';
import { pageMetadata } from '@/lib/seo';

// Re-render at most once a minute so edits in the admin show up quickly
export const revalidate = 60;

interface Props {
  params: { locale: string; slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
  });

  if (!post || !post.published) return { title: 'Post Not Found' };

  const title = params.locale === 'bg' ? post.titleBg : post.titleEn;
  const description = params.locale === 'bg' ? post.excerptBg : post.excerptEn;

  return pageMetadata({
    locale: params.locale,
    path: `/blog/${post.slug}`,
    title,
    description: description || undefined,
    type: 'article',
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: Props) {
  unstable_setRequestLocale(params.locale);

  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: { author: true },
  });

  if (!post || !post.published) {
    notFound();
  }

  const isBg = params.locale === 'bg';
  const title = isBg ? post.titleBg : post.titleEn;
  const content = isBg ? post.contentBg : post.contentEn;

  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <Link
            href={`/${params.locale}/blog`}
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {isBg ? 'Към всички статии' : 'Back to all posts'}
          </Link>

          <article>
            {post.image && (
              <div className="relative w-full h-64 md:h-96 mb-8 rounded-2xl overflow-hidden">
                <img
                  src={post.image}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-4">
                {title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <span>
                  {new Date(post.createdAt).toLocaleDateString(isBg ? 'bg-BG' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
                {post.author && <span>• {post.author.name}</span>}
              </div>
            </header>

            <div className="prose prose-neutral prose-lg max-w-none">
              {content.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
                }
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return <p key={index} className="font-semibold">{paragraph.replace(/\*\*/g, '')}</p>;
                }
                if (paragraph.trim() === '') {
                  return <br key={index} />;
                }
                return <p key={index} className="mb-4">{paragraph}</p>;
              })}
            </div>
          </article>

          <div className="mt-12 pt-8 border-t">
            <div className="bg-primary-50 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                {isBg ? 'Нуждаете се от помощ?' : 'Need help?'}
              </h3>
              <p className="text-neutral-600 mb-4">
                {isBg
                  ? 'Свържете се с нас за безплатна консултация'
                  : 'Contact us for a free consultation'}
              </p>
              <Link
                href={`/${params.locale}/contact`}
                className="btn-primary inline-block"
              >
                {isBg ? 'Свържете се с нас' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
