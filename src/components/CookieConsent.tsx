'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { getConsent, setConsent, OPEN_CONSENT_EVENT } from '@/lib/consent';

export default function CookieConsent() {
  const t = useTranslations('consent');
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (v: 'granted' | 'denied') => {
    setConsent(v);
    setOpen(false);
  };

  return (
    <section
      aria-label={t('label')}
      className="fixed inset-x-3 bottom-3 z-50 sm:left-6 sm:right-auto sm:bottom-6 sm:max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.35)]"
    >
      <p className="text-sm leading-relaxed text-neutral-700">
        {t('text')}{' '}
        <Link href={`/${locale}/privacy`} className="font-medium text-primary-700 underline underline-offset-2">
          {t('more')}
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="flex-1 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700"
        >
          {t('accept')}
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="flex-1 rounded-xl border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50"
        >
          {t('reject')}
        </button>
      </div>
    </section>
  );
}
