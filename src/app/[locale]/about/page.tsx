import PageSchema from '@/components/PageSchema';
import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import { CheckCircle2, Target, Heart, Zap, Shield } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'about' });

  return pageMetadata({
    locale,
    path: '/about',
    title: t('title'),
    description: (await getTranslations({ locale, namespace: 'seo' }))('about'),
  });
}

export default async function AboutPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });

  const values = [
    { icon: CheckCircle2, title: t('values.quality') },
    { icon: Shield, title: t('values.integrity') },
    { icon: Zap, title: t('values.speed') },
    { icon: Heart, title: t('values.support') },
  ];

  return (
    <>
      <PageSchema locale={locale} page="about" />
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      <section className="py-16 lg:py-24">
        <div className="container-custom grid lg:grid-cols-2 gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-workspace.webp"
            alt={
              locale === 'bg'
                ? 'Работно място с лаптоп, графики и научни статии'
                : 'Workspace with a laptop, charts and research papers'
            }
            width={1600}
            height={1200}
            className="w-full h-full min-h-[280px] object-cover rounded-2xl border border-neutral-200"
          />
          <div className="grid gap-6">
            <div className="rounded-2xl border border-neutral-200 p-8 lg:p-10">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900 tracking-tight mb-5">
                {t('story.title')}
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">{t('story.content')}</p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-primary-950 text-white p-8 lg:p-10">
              <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
              <div className="relative">
                <Target className="w-7 h-7 text-accent-400 mb-6" />
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-5">{t('mission.title')}</h2>
                <p className="text-lg text-primary-100/80 leading-relaxed">{t('mission.content')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="container-custom">
          <h2 className="text-3xl md:text-[2.75rem] font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em] mb-10">
            {t('values.title')}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-neutral-200 overflow-hidden bg-neutral-200 gap-px">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-7 lg:p-8">
                <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-8">
                  <value.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">{value.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
