import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

export const runtime = 'edge';
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The share card: cream, gold rule, a teapot and the tagline. */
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
          background: 'linear-gradient(140deg, #FBF7EE 0%, #EAE3D3 48%, #DCD3BF 100%)',
          color: '#232B21',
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
            border: '2px solid #1B7057',
            borderRadius: 32,
            opacity: 0.55,
          }}
        />
        <svg width="132" height="132" viewBox="0 0 32 32" fill="none" stroke="#1B7057" strokeWidth="1.1"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 16c0-4.4 4-7.5 9-7.5s9 3.1 9 7.5-4 8-9 8-9-3.6-9-8Z" />
          <path d="M7 14.5c-2.2.3-3.6 1.3-4.5 2.8 1 1.6 2.4 2.6 4.5 3" />
          <path d="M25 12.6c2.6.4 4 2 4 4.2 0 2.1-1.3 3.5-3.4 4" />
          <path d="M11 9.6c3.2-1.7 6.8-1.7 10 0" />
          <path d="M16 8.5V6" />
          <circle cx="16" cy="5" r="1.2" />
          <path d="M11 24.5h10" />
        </svg>
        <div
          style={{
            fontSize: 34,
            letterSpacing: 12,
            textTransform: 'uppercase',
            color: '#15654E',
            marginTop: 28,
          }}
        >
          {`Est. ${site.established}`}
        </div>
        <div style={{ fontSize: 86, marginTop: 14, letterSpacing: -1 }}>{site.name}</div>
        <div style={{ fontSize: 34, marginTop: 18, color: '#4E5947', fontStyle: 'italic' }}>
          {site.tagline}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 34 }}>
          <div style={{ width: 90, height: 2, background: '#7D9A63' }} />
          <div style={{ fontSize: 26, letterSpacing: 6, color: '#48602F', textTransform: 'uppercase' }}>
            {site.contact.city}
          </div>
          <div style={{ width: 90, height: 2, background: '#7D9A63' }} />
        </div>
      </div>
    ),
    size,
  );
}
