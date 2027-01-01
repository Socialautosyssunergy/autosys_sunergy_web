import { ImageResponse } from 'next/og';

// Generated share image (1200x630) instead of the 4500x4500 / 836KB logo
// JPG that every page previously sent to WhatsApp/LinkedIn/Google as its
// OG/Twitter preview. Commercial/industrial only; home solar belongs to
// sister company Autosys Indore (autosyssolar.com).
export const alt = 'Autosys Sunergy — industrial and commercial solar EPC, Indore';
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
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0b2a5b',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          padding: 64,
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 120,
            height: 120,
            borderRadius: 9999,
            backgroundColor: '#f59e0b',
            marginBottom: 36,
          }}
        />
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, letterSpacing: -1 }}>
          Autosys Sunergy
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 36,
            marginTop: 20,
            color: '#cbd5e1',
            textAlign: 'center',
          }}
        >
          Industrial &amp; Commercial Solar EPC — Indore, Madhya Pradesh
        </div>
        <div style={{ display: 'flex', fontSize: 32, marginTop: 28, color: '#fbbf24', fontWeight: 700 }}>
          Call / WhatsApp +91 8818880540
        </div>
      </div>
    ),
    { ...size },
  );
}
