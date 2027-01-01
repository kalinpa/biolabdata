'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Mail, MapPin } from 'lucide-react';
import { SERVICE_LINKS } from '@/lib/service-links';
import CookieSettingsLink from '@/components/CookieSettingsLink';

export default function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}`, label: nav('home') },
    { href: `/${locale}/services`, label: nav('services') },
    { href: `/${locale}/methods`, label: nav('methods') },
    { href: `/${locale}/about`, label: nav('about') },
    { href: `/${locale}/blog`, label: nav('blog') },
    { href: `/${locale}/contact`, label: nav('contact') },
  ];

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                Bio<span className="text-primary-400">Lab</span>Data
              </span>
            </Link>
            <p className="text-primary-400 font-medium mb-3">{t('tagline')}</p>
            <p className="text-sm text-neutral-400">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-base text-white font-semibold mb-4">{t('links')}</h2>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service landing pages */}
          <div>
            <h2 className="text-base text-white font-semibold mb-4">{nav('services')}</h2>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${locale}/services/${s.slug}`}
                    className="text-sm text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {locale === 'bg' ? s.bg : s.en}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href={`/${locale}/tools/sample-size`}
                  className="text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors duration-200"
                >
                  {locale === 'bg' ? 'Калкулатор за размер на извадката' : 'Sample size calculator'}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tools/statistical-test`}
                  className="text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors duration-200"
                >
                  {locale === 'bg' ? 'Кой статистически тест да избера?' : 'Which statistical test?'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-base text-white font-semibold mb-4">
              {locale === 'bg' ? 'Контакти' : 'Contact'}
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:contact@biolabdata.com"
                  className="text-sm text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                >
                  contact@biolabdata.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-neutral-400">
                  {locale === 'bg' ? 'България' : 'Bulgaria'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-neutral-800">
        <div className="container-custom py-6">
          <div className="flex flex-col items-center justify-between gap-3 text-sm text-neutral-400 sm:flex-row">
            <p>{t('copyright', { year: currentYear })}</p>
            <nav aria-label={t('legal')} className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link href={`/${locale}/privacy`} className="hover:text-primary-400 transition-colors duration-200">
                {t('privacy')}
              </Link>
              <Link href={`/${locale}/terms`} className="hover:text-primary-400 transition-colors duration-200">
                {t('terms')}
              </Link>
              <CookieSettingsLink label={t('cookies')} className="hover:text-primary-400 transition-colors duration-200" />
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
