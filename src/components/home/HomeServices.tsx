import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';

type Service = { title: string; desc: string; features: string[] };

const KEYS = ['academic', 'publications', 'clinical', 'consulting', 'corporate'] as const;

export default async function HomeServices({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'services' });
  const h = await getTranslations({ locale, namespace: 'home' });
  const s = Object.fromEntries(KEYS.map((k) => [k, t.raw(k) as Service])) as Record<(typeof KEYS)[number], Service>;
  const href = `/${locale}/services`;

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-[#f5f7fc]">
      <div className="container-custom">
        {/* Header: title and intro side by side, so the section starts compact */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 tracking-[-0.025em] leading-[1.08]">
              {h('servicesTitle')}
            </h2>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{h('servicesSubtitle')}</p>
          </div>
          <Link
            href={href}
            className="self-start sm:self-auto flex-shrink-0 rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-neutral-800 hover:border-neutral-400"
          >
            {h('allServices')}
          </Link>
        </div>

        {/* Featured: the most requested service, full width */}
        <Link
          href={`${href}/dissertation-statistics`}
          className="group mt-12 lg:mt-16 grid overflow-hidden rounded-3xl bg-[#0b1a3a] text-white md:grid-cols-2"
        >
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">{s.academic.title}</h3>
            <p className="mt-3 text-lg text-white/70 leading-relaxed">{s.academic.desc}</p>
            <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {s.academic.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[15px] text-white/90">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#2ee6d0]/15">
                    <Check className="h-3 w-3 text-[#2ee6d0]" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-[240px] md:min-h-[400px] bg-[#f3f6fc]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/academic.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </Link>

        {/* The other four: same shape, short image band on top, services as tags */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <ServiceCard s={s.publications} img="publications" href={`${href}/publication-statistics`} />
          <ServiceCard s={s.clinical} img="clinical" href={`${href}/clinical-statistics`} />
          <ServiceCard s={s.consulting} img="consulting" href={`${href}/spss-analysis`} />
          <ServiceCard s={s.corporate} img="corporate" href={href} />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, img, href }: { s: Service; img: string; href: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-neutral-200/70 transition-shadow hover:shadow-xl hover:shadow-[#0b1a3a]/[0.06]"
    >
      <div className="relative aspect-[16/7] overflow-hidden bg-[#f3f6fc]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/home/${img}.webp`}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-7 lg:p-8">
        <h3 className="text-xl font-semibold text-neutral-900 tracking-tight group-hover:text-primary-700 transition-colors">
          {s.title}
        </h3>
        <p className="mt-2 text-neutral-600 leading-relaxed">{s.desc}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {s.features.map((f) => (
            <li key={f} className="rounded-full bg-[#eef3fe] px-3 py-1.5 text-[13px] font-medium text-[#24438f]">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
