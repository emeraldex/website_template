import { ImageResponse } from 'next/og';
import { site } from '@/templates/corner-house/data/site';

export const runtime = 'edge';
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The share card: cream, a terracotta frame, the cup mark and the tagline. */
export default async function OpenGraphImage() {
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
          background: 'linear-gradient(140deg, #FFFCF7 0%, #F5F0E8 48%, #EAE2D5 100%)',
          color: '#22262B',
          fontFamily: 'Georgia, serif',
          padding: '64px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 40,
            right: 40,
            bottom: 40,
            border: '2px solid #A3462A',
            borderRadius: 32,
            opacity: 0.55,
          }}
        />
        <svg width="132" height="132" viewBox="0 0 32 32" fill="none" stroke="#A3462A" strokeWidth="1.1"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 12h15v5.5c0 4.1-3.4 7.5-7.5 7.5S7 21.6 7 17.5V12Z" />
          <path d="M22 13.5h1.5a3.5 3.5 0 0 1 0 7H21" />
          <path d="M4 27.5h21" />
          <path d="M12 8.5c1.2-1.1-.5-2.2.5-3.5M17 8.5c1.2-1.1-.5-2.2.5-3.5" />
        </svg>
        <div
          style={{
            fontSize: 34,
            letterSpacing: 12,
            textTransform: 'uppercase',
            color: '#8A3920',
            marginTop: 28,
          }}
        >
          {`Est. ${site.established}`}
        </div>
        <div style={{ fontSize: 86, marginTop: 14, letterSpacing: -1 }}>{site.name}</div>
        <div style={{ fontSize: 34, marginTop: 18, color: '#545B64', fontStyle: 'italic' }}>
          {site.tagline}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 34 }}>
          <div style={{ width: 90, height: 2, background: '#8496A3' }} />
          <div style={{ fontSize: 26, letterSpacing: 6, color: '#405566', textTransform: 'uppercase' }}>
            {site.contact.city}
          </div>
          <div style={{ width: 90, height: 2, background: '#8496A3' }} />
        </div>
      </div>
    ),
    size,
  );
}
