import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'hero' });
  const isBg = locale === 'bg';

  const stats = [
    { value: '100+', label: isBg ? 'завършени проекта' : 'completed projects' },
    { value: '5–10', label: isBg ? 'работни дни до резултат' : 'working days to results' },
    { value: '98%', label: isBg ? 'доволни клиенти' : 'satisfied clients' },
    { value: isBg ? '24 ч' : '24 h', label: isBg ? 'до първия отговор' : 'to first reply' },
  ];

  return (
    // Pulled up under the fixed, transparent header so the visual starts at the top edge
    <section className="relative -mt-20 overflow-hidden bg-[#08132d] text-white">
      {/* Visual: still image everywhere, a slow silent loop on larger screens */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/home/hero-sm.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/hero.webp"
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[70%_center] opacity-60 md:opacity-100"
          />
        </picture>
        <video
          className="absolute inset-0 hidden h-full w-full object-cover object-[70%_center] md:block motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/home/hero.webp"
          aria-hidden="true"
        >
          <source src="/images/home/hero.mp4" type="video/mp4" />
        </video>
        {/* Keep the left side dark enough for the headline */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08132d] via-[#08132d]/85 to-[#08132d]/10 md:via-[#08132d]/70 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08132d] to-transparent" />
      </div>

      <div className="container-custom relative pt-40 pb-14 lg:pt-48 lg:pb-16">
        <div className="max-w-2xl hero-in">
          <h1 className="text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em]">
            {isBg ? (
              <>
                <span className="bg-gradient-to-r from-[#7fb0ff] via-[#4d8dff] to-[#2ee6d0] bg-clip-text text-transparent">
                  Биостатистика
                </span>
                <br />
                за наука и медицина
              </>
            ) : (
              <>
                <span className="bg-gradient-to-r from-[#7fb0ff] via-[#4d8dff] to-[#2ee6d0] bg-clip-text text-transparent">
                  Biostatistics
                </span>
                <br />
                for science and medicine
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-white/75">{t('subtitle')}</p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-[#08132d] transition hover:bg-[#e8f0ff]"
            >
              {t('cta')}
            </Link>
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center justify-center rounded-xl border border-white/25 px-7 py-3.5 text-base font-medium text-white transition hover:bg-white/10"
            >
              {t('secondary')}
            </Link>
          </div>

          <p className="mt-6 text-sm text-white/55">
            {isBg
              ? 'Безплатна първа консултация · SPSS, R, Stata, Excel'
              : 'Free first consultation · SPSS, R, Stata, Excel'}
          </p>
        </div>

        <dl className="hero-in hero-in-late mt-20 lg:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#08132d]/60 px-6 py-6 sm:px-8">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums">{s.value}</dd>
              <dd className="mt-1.5 text-sm text-white/60">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
