import { ImageResponse } from 'next/og';
import { site } from '@/templates/anjung-telang/data/site';

export const alt = `${site.name}: ${site.tagline.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const petal = 'M0 -4C7 -14 7 -30 0 -44C-7 -30 -7 -14 0 -4Z';

/** The share card: the blue wall, the carved gable flower, the name. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#232A6B', color: '#FFFFFF', fontFamily: 'sans-serif' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} style={{ height: 70, width: 1200, borderBottom: '4px solid #181D50' }} />
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 80px' }}>
          <svg width="300" height="300" viewBox="-50 -50 100 100">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path key={deg} d={petal} fill="#E3A9E6" transform={`rotate(${deg}) scale(${deg % 90 ? 0.78 : 1})`} />
            ))}
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 64, width: 680 }}>
            <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>{site.name}</div>
            <div style={{ fontSize: 42, marginTop: 28, lineHeight: 1.25, color: '#C9D0F2' }}>{site.tagline.en}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
