import { markGrains, markPaths } from '@/templates/tiga-tangkai/components/grain/label';

/** The company mark: three stalks from one root. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        {markPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="currentColor">
        {markGrains.map(([x, y, turn]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.7" ry="4.6" transform={`rotate(${turn} ${x} ${y})`} />
        ))}
      </g>
    </svg>
  );
}
