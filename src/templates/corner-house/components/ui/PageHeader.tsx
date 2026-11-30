import type { ReactNode } from 'react';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';

export function PageHeader({
  label,
  title,
  intro,
  children,
  motif = 'spark',
}: {
  label: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  motif?: 'cup' | 'mug' | 'spark' | 'croissant' | 'cake';
}) {
  return (
    <header className="relative overflow-hidden border-b border-secondary/20 bg-canvas-deep/60 pb-14 pt-28 sm:pt-32">
      <div className="pointer-events-none absolute -right-16 top-6 h-64 w-64 rounded-full bg-primary-soft/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-secondary-soft/50 blur-3xl" />
      <div className="shell relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="label text-secondary-deep">{label}</p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{title}</h1>
          {intro ? (
            <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
              {intro}
            </p>
          ) : null}
          <SectionDivider motif={motif} className="mx-auto mt-8 max-w-xs" />
          {children ? <div className="mt-8">{children}</div> : null}
        </Reveal>
      </div>
    </header>
  );
}
