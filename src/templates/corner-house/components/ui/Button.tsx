import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/templates/corner-house/lib/format';

type Variant = 'primary' | 'dark' | 'outline' | 'quiet';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  // Primary is a deep terracotta, so it carries paper text (5.9:1).
  primary: 'bg-primary text-paper hover:bg-primary-deep border-primary hover:border-primary-deep',
  dark: 'bg-ink text-paper hover:bg-ink-soft border-ink hover:border-ink-soft',
  outline: 'bg-transparent text-ink border-secondary hover:bg-secondary-soft/60',
  quiet: 'bg-paper text-ink border-secondary/30 hover:border-secondary hover:bg-canvas-deep',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[0.82rem]',
  md: 'px-6 py-3 text-[0.92rem]',
  lg: 'px-8 py-4 text-[0.98rem]',
};

const shared =
  'inline-flex items-center justify-center gap-2 rounded-full border font-sans tracking-wide ' +
  'transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ' +
  'disabled:pointer-events-none disabled:opacity-50 shadow-soft hover:shadow-lift';

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: BaseProps & ComponentProps<'button'>) {
  return (
    <button className={cx(shared, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  ...rest
}: BaseProps & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={cx(shared, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  );
}
