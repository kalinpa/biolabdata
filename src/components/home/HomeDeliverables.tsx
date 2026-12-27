import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';

export default async function HomeDeliverables({ locale }: { locale: string }) {
  const h = await getTranslations({ locale, namespace: 'home' });
  const items = h.raw('deliver') as string[];

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#f3f6fc] aspect-[4/3]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/report.webp"
            alt={locale === 'bg' ? 'Статистически доклад с таблици и графики' : 'Statistical report with tables and charts'}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 tracking-[-0.025em] leading-[1.08]">
            {h('deliverTitle')}
          </h2>
          <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{h('deliverSubtitle')}</p>

          <ul className="mt-9 space-y-4">
            {items.map((item) => (
              <li key={item} className="flex gap-4">
                <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#e6fbf8]">
                  <Check className="h-4 w-4 text-[#0a9e8e]" strokeWidth={2.5} />
                </span>
                <span className="text-[17px] text-neutral-800 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-9 border-t border-neutral-200 pt-6 text-sm text-neutral-500">{h('formats')}</p>
        </div>
      </div>
    </section>
  );
}
