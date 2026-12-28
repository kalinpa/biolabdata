'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { PublicReview } from '@/lib/reviews';

function Stars({ n, className = 'h-4 w-4' }: { n: number; className?: string }) {
  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${i <= n ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}`} />
      ))}
    </div>
  );
}

/**
 * Approved client reviews, loaded in the browser so the static homepage never
 * has to be rebuilt when a review is approved. Renders nothing until the first
 * review is published.
 */
export default function HomeReviews({ locale }: { locale: string }) {
  const t = useTranslations('home');
  const [reviews, setReviews] = useState<PublicReview[]>([]);

  useEffect(() => {
    fetch('/api/reviews/public')
      .then((r) => (r.ok ? r.json() : { reviews: [] }))
      .then((d) => setReviews(Array.isArray(d.reviews) ? d.reviews : []))
      .catch(() => {});
  }, []);

  if (!reviews.length) return null;

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const avgText = avg.toLocaleString(locale === 'bg' ? 'bg-BG' : 'en-GB', { maximumFractionDigits: 1 });

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white">
      <div className="container-custom">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 tracking-[-0.025em] leading-[1.08]">
              {t('reviewsTitle')}
            </h2>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{t('reviewsSubtitle')}</p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto rounded-2xl bg-[#f5f7fc] px-5 py-3">
            <span className="text-3xl font-semibold text-neutral-900">{avgText}</span>
            <div>
              <Stars n={Math.round(avg)} />
              <p className="mt-1 text-sm text-neutral-600">{t('reviewsCount', { count: reviews.length })}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 columns-1 gap-6 md:columns-2 lg:columns-3">
          {reviews.slice(0, 9).map((r) => (
            <figure key={r.id} className="mb-6 break-inside-avoid rounded-3xl bg-[#f5f7fc] p-6 md:p-7">
              <Stars n={r.rating} />
              <span className="sr-only">{t('reviewsStars', { n: r.rating })}</span>
              <blockquote className="mt-4 text-neutral-800 leading-relaxed whitespace-pre-line">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold text-white">
                  {r.initials.replace(/\.\s?/g, '')}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold text-neutral-900">{r.initials}</span>
                  {(r.role || r.service) && (
                    <span className="block text-neutral-600">{[r.role, r.service].filter(Boolean).join(' · ')}</span>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
