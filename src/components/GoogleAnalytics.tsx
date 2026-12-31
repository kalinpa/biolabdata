'use client';

import { useEffect } from 'react';
import { initAnalytics } from '@/lib/consent';

// Google Analytics loads on every page; cookies wait for consent (see lib/consent).
export default function GoogleAnalytics() {
  useEffect(() => {
    initAnalytics();
  }, []);
  return null;
}
