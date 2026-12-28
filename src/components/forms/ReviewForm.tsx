'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Star, CheckCircle, AlertCircle, Send } from 'lucide-react';

type Status = 'loading' | 'open' | 'used' | 'invalid' | 'error' | 'done';

const SERVICES = ['academic', 'publication', 'clinical', 'consulting', 'other'] as const;

export default function ReviewForm({ locale }: { locale: string }) {
  const t = useTranslations('review');
  const st = useTranslations('contact.form');
  const token = useSearchParams().get('t') ?? '';

  const [status, setStatus] = useState<Status>('loading');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [service, setService] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!token) return setStatus('invalid');
    fetch(`/api/reviews?t=${encodeURIComponent(token)}`)
      .then((r) => r.json())
      .then((d) => setStatus(d.status === 'open' || d.status === 'used' ? d.status : 'invalid'))
      .catch(() => setStatus('error'));
  }, [token]);

  if (status === 'loading') return <p className="text-neutral-500">{t('loading')}</p>;
  if (status !== 'open' && status !== 'done') {
    const msg = status === 'used' ? t('used') : status === 'error' ? t('error') : t('invalid');
    return (
      <div className="flex gap-3 text-neutral-700">
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-neutral-400" />
        <p>{msg}</p>
      </div>
    );
  }
  if (status === 'done') {
    return (
      <div className="flex gap-3 text-green-800">
        <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0" />
        <div>
          <p className="text-lg font-semibold">{t('thanksTitle')}</p>
          <p className="mt-1 text-neutral-700">{t('thanksText')}</p>
        </div>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!rating) return setError(t('errRating'));
    if (text.trim().length < 20) return setError(t('errText'));
    if (name.trim().length < 2) return setError(t('errName'));
    if (!consent) return setError(t('errConsent'));
    setSending(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          t: token,
          rating,
          text: text.trim(),
          name: name.trim(),
          role: role.trim() || undefined,
          service: service ? st(`serviceOptions.${service}`) : undefined,
          locale,
          consent,
          website,
        }),
      });
      if (res.ok) setStatus('done');
      else if (res.status === 409) setStatus('used');
      else setError(t('error'));
    } catch {
      setError(t('error'));
    } finally {
      setSending(false);
    }
  };

  const shown = hover || rating;

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      <fieldset>
        <legend className="label">{t('rating')} *</legend>
        <div className="mt-1 flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={t('starsLabel', { n })}
              aria-pressed={rating === n}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              className="rounded-lg p-1 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600"
            >
              <Star className={`h-9 w-9 ${n <= shown ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}`} />
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="text" className="label">{t('text')} *</label>
        <textarea
          id="text"
          rows={6}
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="input resize-y"
          placeholder={t('textPlaceholder')}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">{t('name')} *</label>
          <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="input" />
          <p className="mt-1 text-sm text-neutral-500">{t('nameHint')}</p>
        </div>
        <div>
          <label htmlFor="role" className="label">{t('role')}</label>
          <input id="role" value={role} onChange={(e) => setRole(e.target.value)} className="input" placeholder={t('rolePlaceholder')} />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="label">{t('service')}</label>
        <select id="service" value={service} onChange={(e) => setService(e.target.value)} className="input">
          <option value="">—</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>{st(`serviceOptions.${s}`)}</option>
          ))}
        </select>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <label className="flex items-start gap-3">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 rounded border-neutral-300" />
        <span className="text-sm text-neutral-700">{t('consent')} *</span>
      </label>

      {error && (
        <p role="alert" className="flex gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
          {error}
        </p>
      )}

      <button type="submit" disabled={sending} className="btn-primary inline-flex items-center gap-2 disabled:opacity-60">
        <Send className="h-4 w-4" />
        {sending ? t('sending') : t('submit')}
      </button>
    </form>
  );
}
