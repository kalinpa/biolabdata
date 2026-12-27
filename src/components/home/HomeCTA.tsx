import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function HomeCTA({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cta' });

  return (
    <section className="pb-20 md:pb-28 bg-white">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#08132d] px-8 py-16 sm:px-14 sm:py-20 text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/cta-bg.webp"
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08132d] via-[#08132d]/80 to-transparent" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">{t('title')}</h2>
            <p className="mt-4 text-lg text-white/70">{t('subtitle')}</p>
            <Link
              href={`/${locale}/contact`}
              className="mt-9 inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-[#08132d] transition hover:bg-[#e8f0ff]"
            >
              {t('button')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
