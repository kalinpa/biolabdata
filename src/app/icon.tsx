
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
          borderRadius: '8px',
          gap: '2px',
          padding: '6px',
        }}
      >
        <div style={{ width: '6px', height: '16px', background: 'white', borderRadius: '2px' }} />
        <div style={{ width: '6px', height: '22px', background: 'white', borderRadius: '2px' }} />
        <div style={{ width: '6px', height: '12px', background: 'white', borderRadius: '2px' }} />
      </div>
    ),
    { ...size }
  );
}
