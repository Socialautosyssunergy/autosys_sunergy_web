import { ImageResponse } from 'next/og';

// 512x512 generated icon used as the Organization schema logo and the
// PNG favicon fallback, replacing the 4500x4500 / 836KB logo JPG.
export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0b2a5b',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 150,
            height: 150,
            borderRadius: 9999,
            backgroundColor: '#f59e0b',
            marginBottom: 36,
          }}
        />
        <div style={{ display: 'flex', fontSize: 64, fontWeight: 800 }}>Autosys</div>
        <div style={{ display: 'flex', fontSize: 64, fontWeight: 800, color: '#fbbf24' }}>
          Sunergy
        </div>
      </div>
    ),
    { ...size },
  );
}
