import { roastLabels, type RoastLevel } from '@/templates/ember/data/beans';
import { cx } from '@/templates/ember/lib/format';

/** Five segments from light to dark, with the level spelled out for screen readers. */
export function RoastMeter({ level, className, showLabel = true }: { level: RoastLevel; className?: string; showLabel?: boolean }) {
  return (
    <div className={cx('flex items-center gap-3', className)}>
      <div role="img" aria-label={`Roast level ${level} of 5: ${roastLabels[level]}`} className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={cx(
              'h-2.5 w-5 rounded-[2px]',
              n <= level ? 'bg-primary' : 'border border-ink/30 bg-transparent',
            )}
          />
        ))}
      </div>
      {showLabel ? (
        <span aria-hidden className="em-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-soft">
          {roastLabels[level]}
        </span>
      ) : null}
    </div>
  );
}
