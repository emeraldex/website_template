import { ImageResponse } from 'next/og';
import { gallery, templates } from '@/templates/registry';

export const runtime = 'edge';
export const alt = gallery.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The landing page's share card: the title and one swatch strip per template. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 84px',
          background: '#FAFAF9',
          color: '#1C1917',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: 'uppercase', color: '#78716C' }}>
          Website templates for cafes
        </div>
        <div style={{ fontSize: 76, marginTop: 20, lineHeight: 1.05, maxWidth: 900 }}>{gallery.name}</div>
        <div style={{ display: 'flex', gap: 28, marginTop: 56 }}>
          {templates.map((template) => (
            <div key={template.slug} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex' }}>
                {template.swatches.map((hex) => (
                  <div key={hex} style={{ width: 56, height: 56, background: hex, border: '2px solid #E7E5E4' }} />
                ))}
              </div>
              <div style={{ fontSize: 30 }}>{template.name}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
