'use client';

import { useEffect } from 'react';
import { initAnalytics } from '@/lib/consent';

// Google Analytics loads only after cookie consent (see CookieConsent).
export default function GoogleAnalytics() {
  useEffect(() => {
    initAnalytics();
  }, []);
  return null;
}
