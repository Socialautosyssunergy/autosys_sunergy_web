import { ImageResponse } from 'next/og';

// 180x180 generated Apple touch icon, replacing the 4500x4500 / 836KB
// logo JPG previously downloaded by every iOS visitor.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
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
            width: 64,
            height: 64,
            borderRadius: 9999,
            backgroundColor: '#f59e0b',
            marginBottom: 14,
          }}
        />
        <div style={{ display: 'flex', fontSize: 30, fontWeight: 800 }}>Autosys</div>
        <div style={{ display: 'flex', fontSize: 30, fontWeight: 800, color: '#fbbf24' }}>
          Sunergy
        </div>
      </div>
    ),
    { ...size },
  );
}
