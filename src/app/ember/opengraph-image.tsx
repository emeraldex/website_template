import { ImageResponse } from 'next/og';
import { site } from '@/templates/ember/data/site';

export const runtime = 'edge';
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The share card: near-black, a big condensed wordmark, an ember glow. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'radial-gradient(circle at 85% 20%, rgba(255,106,43,0.55), rgba(255,106,43,0.08) 40%, #14110F 70%)',
          backgroundColor: '#14110F',
          color: '#F3EDE4',
          fontFamily: 'Arial, sans-serif',
          padding: '64px 72px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, letterSpacing: 6, textTransform: 'uppercase', color: '#B8A07A' }}>
          <span>Coffee roasters</span>
          <span>{`Est. ${site.established}`}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 230, fontWeight: 900, lineHeight: 0.85, letterSpacing: -6, textTransform: 'uppercase' }}>
            Ember
          </div>
          <div style={{ fontSize: 48, marginTop: 24, color: '#FF6A2B', textTransform: 'uppercase', letterSpacing: 2 }}>
            {site.tagline}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: '#B3A899' }}>
          {`${site.address.area}, ${site.address.city} · open till 1am Fri & Sat`}
        </div>
      </div>
    ),
    size,
  );
}
