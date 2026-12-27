import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BioLabData',
    short_name: 'BioLabData',
    description: 'Биостатистика за наука и медицина',
    start_url: '/bg',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#1A61F5',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
