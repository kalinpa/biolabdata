import { Metadata } from 'next';
import { Suspense } from 'react';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import PageHeader from '@/components/layout/PageHeader';
import ReviewForm from '@/components/forms/ReviewForm';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'review' });
  // Reached only through a personal link; keep it out of search results.
  return { title: t('title'), robots: { index: false, follow: false } };
}

export default async function ReviewPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'review' });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <section className="py-12 md:py-16">
        <div className="container-custom max-w-2xl">
          <div className="rounded-3xl bg-white p-6 md:p-8 ring-1 ring-neutral-200/70">
            <Suspense fallback={null}>
              <ReviewForm locale={locale} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
