import { SparkIcon, MugIcon, CupIcon, CroissantIcon, CakeIcon } from '@/templates/corner-house/components/icons';
import { cx } from '@/templates/corner-house/lib/format';

const motifs = {
  cup: CupIcon,
  mug: MugIcon,
  spark: SparkIcon,
  croissant: CroissantIcon,
  cake: CakeIcon,
} as const;

/** Two hairlines with a little piece of line-art holding them apart. */
export function SectionDivider({
  motif = 'cup',
  className,
  label,
}: {
  motif?: keyof typeof motifs;
  className?: string;
  label?: string;
}) {
  const Motif = motifs[motif];
  return (
    <div className={cx('flex items-center gap-4 sm:gap-6', className)} role="presentation">
      <span className="hairline" />
      {label ? <span className="label whitespace-nowrap text-secondary-deep">{label}</span> : null}
      <Motif className="h-7 w-7 shrink-0 text-secondary-deep" />
      <span className="hairline" />
    </div>
  );
}
