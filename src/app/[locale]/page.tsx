import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import HomeHero from '@/components/home/HomeHero';
import HomeServices from '@/components/home/HomeServices';
import HomeDeliverables from '@/components/home/HomeDeliverables';
import HomeProcess from '@/components/home/HomeProcess';
import HomeBlog from '@/components/home/HomeBlog';
import HomeReviews from '@/components/home/HomeReviews';
import HomeCTA from '@/components/home/HomeCTA';
import FAQSection from '@/components/sections/FAQSection';
import JsonLd from '@/components/JsonLd';
import { webPageSchema } from '@/lib/schema';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    ...pageMetadata({
      locale,
      path: '',
      // Already contains "BioLabData", so skip the layout's title template
      title: t('title'),
      description: t('description'),
      absoluteTitle: true,
    }),
    keywords: t('keywords'),
  };
}

export default async function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return (
    <>
      <JsonLd data={webPageSchema({ locale, path: '', name: t('title'), description: t('description') })} />
      <HomeHero locale={locale} />
      <HomeServices locale={locale} />
      <HomeDeliverables locale={locale} />
      <HomeProcess locale={locale} />
      <HomeReviews locale={locale} />
      <HomeBlog locale={locale} />
      <FAQSection locale={locale} padTop />
      <HomeCTA locale={locale} />
    </>
  );
}
