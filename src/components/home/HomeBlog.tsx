import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getPosts } from '@/lib/blog';

export default async function HomeBlog({ locale }: { locale: string }) {
  const h = await getTranslations({ locale, namespace: 'home' });
  const posts = getPosts(locale).slice(0, 3);
  if (!posts.length) return null;
  const read = locale === 'bg' ? 'мин. четене' : 'min read';

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-[#f5f7fc]">
      <div className="container-custom">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 tracking-[-0.025em] leading-[1.08]">
              {h('blogTitle')}
            </h2>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{h('blogSubtitle')}</p>
          </div>
          <Link
            href={`/${locale}/blog`}
            className="self-start sm:self-auto rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-neutral-800 hover:border-neutral-400"
          >
            {h('blogAll')}
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/${locale}/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-neutral-200/70 transition-shadow hover:shadow-xl hover:shadow-[#0b1a3a]/[0.06]"
            >
              <div className="aspect-[1200/630] overflow-hidden bg-[#f3f6fc]">
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt={p.imageAlt ?? p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm text-neutral-500">
                  {p.category ? `${p.category} · ` : ''}
                  {p.readingMinutes} {read}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-neutral-900 group-hover:text-primary-700 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] text-neutral-600 leading-relaxed line-clamp-3">{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
