import { SprigIcon, TeacupIcon, TeapotIcon, SconeIcon, CakeIcon } from '@/components/icons';
import { cx } from '@/lib/format';

const motifs = {
  teapot: TeapotIcon,
  teacup: TeacupIcon,
  sprig: SprigIcon,
  scone: SconeIcon,
  cake: CakeIcon,
} as const;

/** Two gold hairlines with a little piece of line-art holding them apart. */
export function SectionDivider({
  motif = 'teapot',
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
      {label ? <span className="label whitespace-nowrap text-sage-deep">{label}</span> : null}
      <Motif className="h-7 w-7 shrink-0 text-sage-deep" />
      <span className="hairline" />
    </div>
  );
}
