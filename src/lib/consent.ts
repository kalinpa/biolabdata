'use client';

// Cookie consent + Google Consent Mode v2 (advanced mode): gtag.js loads on
// every page view. Until the visitor accepts, analytics_storage is denied, so
// Google sets no cookies and receives only cookieless pings; after "accept"
// it switches to normal measurement with the _ga cookies.

export const GA_ID = 'G-CQ58GLBGNV';
const KEY = 'bld-consent';
export const CONSENT_EVENT = 'bld-consent-change';
export const OPEN_CONSENT_EVENT = 'bld-open-consent';

export type Consent = 'granted' | 'denied';

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function gtag(...args: unknown[]) {
  const w = window as GtagWindow;
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function () {
      // gtag.js expects the Arguments object, not an array
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }
  w.gtag(...args);
}

let loaded = false;

/** Sets consent defaults and, if consent was given, loads gtag.js. Runs once per page view. */
export function initAnalytics() {
  if (loaded) return;
  const consent = getConsent();
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: consent === 'granted' ? 'granted' : 'denied',
  });
  gtag('set', 'ads_data_redaction', true);
  loadGtag();
}

function loadGtag() {
  if (loaded) return;
  loaded = true;
  gtag('js', new Date());
  gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function deleteGaCookies() {
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid') {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      });
    }
  });
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* private mode: the choice lasts for this page view */
  }
  gtag('consent', 'update', { analytics_storage: value });
  if (value === 'denied') deleteGaCookies();
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

/** Sends a GA4 event (cookieless until the visitor accepts). */
export function track(name: string, params: Record<string, unknown> = {}) {
  if (!loaded) return;
  gtag('event', name, params);
}
