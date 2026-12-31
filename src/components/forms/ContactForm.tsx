'use client';

import { useState } from 'react';
import { track } from '@/lib/consent';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  // At least 8 digits once spaces, dashes and the + are removed
  phone: z.string().refine((v) => v.replace(/\D/g, '').length >= 8, 'phone'),
  university: z.string().optional(),
  subject: z.string().optional(),
  serviceType: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  privacy: z.boolean().refine((val) => val === true, 'You must agree to the privacy policy'),
  website: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Free mail providers whose messages often go unread or land in spam; for these
// we steer the client to Viber.
const UNRELIABLE_MAIL = /@(abv\.bg)\s*$/i;

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [viberUrl, setViberUrl] = useState<string | null>(null);
  const [sentFromAbv, setSentFromAbv] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const isAbv = UNRELIABLE_MAIL.test(watch('email') ?? '');

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json().catch(() => ({}));
        setSubmitStatus('success');
        setViberUrl(result.viber ?? null);
        track('generate_lead', { form: 'contact', service_type: data.serviceType || 'not_set', abv_mail: UNRELIABLE_MAIL.test(data.email) });
        setSentFromAbv(UNRELIABLE_MAIL.test(data.email));
        reset();
        // On phones, open the Viber chat straight away; the button below stays as a fallback
        if (result.viber && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
          track('viber_open', { trigger: 'auto' });
          window.location.href = result.viber;
        }
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const serviceOptions = [
    { value: '', label: t('serviceOptions.notSure') },
    { value: 'academic', label: t('serviceOptions.academic') },
    { value: 'publication', label: t('serviceOptions.publication') },
    { value: 'clinical', label: t('serviceOptions.clinical') },
    { value: 'consulting', label: t('serviceOptions.consulting') },
    { value: 'other', label: t('serviceOptions.other') },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Honeypot — hidden from humans, bots tend to fill it */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {/* Name & Email */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="label">
            {t('name')} *
          </label>
          <input
            type="text"
            id="name"
            {...register('name')}
            className={`input ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder={t('namePlaceholder')}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="label">
            {t('email')} *
          </label>
          <input
            type="email"
            id="email"
            {...register('email')}
            className={`input ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder={t('emailPlaceholder')}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
          {isAbv && !errors.email && (
            <p role="note" className="mt-2 flex gap-2 rounded-lg bg-[#f3f1fe] px-3 py-2 text-sm text-[#3f2f9e]">
              <MessageCircle className="mt-0.5 w-4 h-4 flex-shrink-0" />
              <span>{t('abvHint')}</span>
            </p>
          )}
        </div>
      </div>

      {/* Phone & University */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="label">
            {t('phone')} *
          </label>
          <input
            type="tel"
            id="phone"
            autoComplete="tel"
            {...register('phone')}
            className={`input ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder={t('phonePlaceholder')}
          />
          {errors.phone && <p className="mt-1 text-sm text-red-500">{t('phoneError')}</p>}
        </div>

        <div>
          <label htmlFor="university" className="label">
            {t('university')}
          </label>
          <input
            type="text"
            id="university"
            {...register('university')}
            className="input"
            placeholder={t('universityPlaceholder')}
          />
        </div>
      </div>

      {/* Subject & Service Type */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="subject" className="label">
            {t('subject')}
          </label>
          <input
            type="text"
            id="subject"
            {...register('subject')}
            className="input"
            placeholder={t('subjectPlaceholder')}
          />
        </div>

        <div>
          <label htmlFor="serviceType" className="label">
            {t('service')}
          </label>
          <select id="serviceType" {...register('serviceType')} className="input">
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="label">
          {t('message')} *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          className={`input resize-none ${errors.message ? 'border-red-500 focus:ring-red-500' : ''}`}
          placeholder={t('messagePlaceholder')}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
        )}
      </div>

      {/* Privacy */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="privacy"
          {...register('privacy')}
          className="mt-1 w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
        />
        <label htmlFor="privacy" className="text-sm text-neutral-600">
          {t('privacy')} *
        </label>
      </div>
      {errors.privacy && (
        <p className="text-sm text-red-500">{errors.privacy.message}</p>
      )}

      {/* Submit Status */}
      {submitStatus === 'success' && (
        <div className="p-5 bg-green-50 border border-green-200 rounded-xl text-green-800">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <p>{t('success')}</p>
          </div>
          {viberUrl && (
            <div className="mt-4 border-t border-green-200 pt-4">
              <p className="text-sm text-green-900">{sentFromAbv ? t('viberHintAbv') : t('viberHint')}</p>
              <a
                href={viberUrl}
                onClick={() => track('viber_open', { trigger: 'button' })}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#7360F2] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#5f4de0]"
              >
                <MessageCircle className="w-5 h-5" />
                {t('viberButton')}
              </a>
            </div>
          )}
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{t('error')}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <span className="spinner" />
            {t('sending')}
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            {t('submit')}
          </>
        )}
      </button>
    </form>
  );
}
