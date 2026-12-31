import { ImageResponse } from 'next/og';
import { markGrains, markPaths } from '@/templates/tiga-tangkai/components/grain/label';
import { site } from '@/templates/tiga-tangkai/data/site';

export const alt = `${site.name}: ${site.tagline.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The share card: the three grounds, the mark and the name. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', color: '#FFF7E3', background: '#106246', fontFamily: 'serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 960, paddingLeft: 84 }}>
          <svg width="150" height="150" viewBox="0 0 48 48">
            {markPaths.map((d) => (
              <path key={d} d={d} fill="none" stroke="#F7BE2E" strokeWidth="2.6" strokeLinecap="round" />
            ))}
            {markGrains.map(([x, y, turn]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.7" ry="4.6" fill="#F7BE2E" transform={`rotate(${turn} ${x} ${y})`} />
            ))}
          </svg>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, marginTop: 30 }}>{site.name}</div>
          <div style={{ fontSize: 42, lineHeight: 1.25, marginTop: 26, width: 760 }}>{site.tagline.en}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: 240 }}>
          <div style={{ flex: 1, background: '#187A56' }} />
          <div style={{ flex: 1, background: '#3A64E2' }} />
          <div style={{ flex: 1, background: '#C04A2C' }} />
        </div>
      </div>
    ),
    size,
  );
}
