import { ImageResponse } from 'next/og';
import { site } from '@/templates/sunny-side/data/site';

export const runtime = 'edge';
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const INK = '#2B2D42';

/** The share card: sunny yellow, a sticker-style egg, the name and tagline. No emoji or remote fonts. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          background: '#FFD23F',
          color: INK,
          fontFamily: 'sans-serif',
          padding: '72px',
          position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', top: 60, right: 90, width: 120, height: 120, borderRadius: 999, background: '#7FDDB8', border: `8px solid ${INK}` }} />
        <div style={{ position: 'absolute', bottom: 70, right: 300, width: 70, height: 70, borderRadius: 999, background: '#C7B5FF', border: `8px solid ${INK}` }} />
        <div style={{ display: 'flex', position: 'relative', width: 340, height: 340, marginRight: 64 }}>
          <div style={{ position: 'absolute', left: 16, top: 16, width: 320, height: 320, borderRadius: 999, background: INK }} />
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 320,
              height: 320,
              borderRadius: 999,
              background: '#FFFFFF',
              border: `10px solid ${INK}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 140, height: 140, borderRadius: 999, background: '#FFB627', border: `10px solid ${INK}` }} />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 620 }}>
          <div
            style={{
              display: 'flex',
              alignSelf: 'flex-start',
              background: '#FF6B57',
              border: `6px solid ${INK}`,
              borderRadius: 999,
              padding: '8px 26px',
              fontSize: 30,
              fontWeight: 700,
              transform: 'rotate(-4deg)',
            }}
          >
            {`Brunch & dessert · ${site.contact.suburb}`}
          </div>
          <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1, marginTop: 28, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 40, fontWeight: 600, marginTop: 20 }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
