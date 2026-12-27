import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServicePages } from '@/lib/services';

/** Cards linking to every service landing page (content/services). */
export default function ServicePagesGrid({ locale }: { locale: string }) {
  const pages = getServicePages(locale);
  if (!pages.length) return null;
  const isBg = locale === 'bg';

  return (
    <section className="pt-16 lg:pt-20">
      <div className="container-custom">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
          {isBg ? 'Изберете според вашия проект' : 'Choose by your project'}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-neutral-600">
          {isBg
            ? 'Подробно описание на всяка услуга: какво включва, кои методи използваме и как протича работата.'
            : 'A detailed page for each service: what is included, which methods we use and how the work goes.'}
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${locale}/services/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg hover:shadow-neutral-900/5"
              >
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" loading="lazy" className="aspect-[16/7] w-full object-cover bg-neutral-100" />
                )}
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-lg font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">
                    {p.name}
                  </span>
                  <span className="mt-2 text-[15px] text-neutral-600 leading-relaxed">{p.summary}</span>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary-600">
                    {isBg ? 'Научете повече' : 'Learn more'}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
