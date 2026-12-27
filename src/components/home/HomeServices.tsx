import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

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
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 tracking-[-0.025em] leading-[1.08]">
            {h('servicesTitle')}
          </h2>
          <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{h('servicesSubtitle')}</p>
        </div>

        <div className="mt-12 lg:mt-16 grid gap-5 lg:grid-cols-3">
          {/* Featured: the most requested service, wide card */}
          <Link
            href={href}
            className="group lg:col-span-2 grid md:grid-cols-2 overflow-hidden rounded-3xl bg-[#0b1a3a] text-white"
          >
            <div className="flex flex-col p-8 sm:p-10">
              <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight">{s.academic.title}</h3>
              <p className="mt-3 text-white/70 leading-relaxed">{s.academic.desc}</p>
              <ul className="mt-6 space-y-2.5 text-[15px] text-white/85">
                {s.academic.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2ee6d0]" />
                    {f}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-8 text-sm font-medium text-[#7fb0ff] group-hover:text-white transition-colors">
                {h('more')}
              </span>
            </div>
            <div className="relative min-h-[260px] bg-[#f3f6fc]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/home/academic.webp"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
          </Link>

          <ServiceCard s={s.publications} img="publications" href={href} more={h('more')} />
          <ServiceCard s={s.clinical} img="clinical" href={href} more={h('more')} />
          <ServiceCard s={s.consulting} img="consulting" href={href} more={h('more')} />
          <ServiceCard s={s.corporate} img="corporate" href={href} more={h('more')} />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, img, href, more }: { s: Service; img: string; href: string; more: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-neutral-200/70 transition-shadow hover:shadow-xl hover:shadow-[#0b1a3a]/[0.06]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f3f6fc]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/home/${img}.webp`}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-xl font-semibold text-neutral-900 tracking-tight">{s.title}</h3>
        <p className="mt-2 text-neutral-600 leading-relaxed">{s.desc}</p>
        <p className="mt-4 text-sm text-neutral-500 leading-relaxed">{s.features.join(' · ')}</p>
        <span className="mt-auto pt-6 text-sm font-medium text-primary-600 group-hover:text-primary-700">{more}</span>
      </div>
    </Link>
  );
}
