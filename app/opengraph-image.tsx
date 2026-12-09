import { ImageResponse } from 'next/og';

export const alt = 'Flow Productions';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          backgroundColor: '#000000',
          color: '#ffffff',
          padding: '72px',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: '#a3a3a3' }}>FARO · PORTUGAL</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>
          Flow Productions
        </div>
        <div style={{ fontSize: 32, marginTop: 28, color: '#e5e5e5' }}>
          Design · Marketing · Audiovisual · Animação
        </div>
      </div>
    ),
    { ...size },
  );
}
