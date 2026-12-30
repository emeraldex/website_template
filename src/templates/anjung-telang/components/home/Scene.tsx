import { memo } from 'react';
import { sceneArt } from '@/templates/anjung-telang/components/home/scene-art';

const stars = [
  [90, 120], [210, 60], [330, 190], [455, 90], [560, 250], [640, 70], [735, 170], [850, 60], [930, 210], [1040, 110], [1120, 40], [1290, 90], [1375, 220], [150, 300], [410, 330], [1010, 300], [-60, 90], [-190, 230], [-320, 60], [-450, 170], [-610, 100], [-760, 260], [-900, 70],
] as const;

/** The house. It never re-renders: only the CSS variables around it change. */
export const Scene = memo(function Scene() {
  return (
    <svg className="at-scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMax slice" aria-hidden focusable="false">
      <g className="at-stars" fill="#fff">
        {stars.map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={i % 3 ? 2.4 : 3.6} />
        ))}
      </g>
      <circle className="at-sun" r="54" />
      {/* Our own generated drawing, not user content. */}
      <g dangerouslySetInnerHTML={{ __html: sceneArt }} />
    </svg>
  );
});
