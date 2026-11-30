import type { ReactNode } from 'react';

/** The big typographic header every inner page opens with. */
export function PageIntro({
  index,
  label,
  title,
  accent,
  children,
  aside,
}: {
  index: string;
  label: string;
  title: string;
  /** A second line in ember orange. */
  accent?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-ink/10 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div aria-hidden className="em-glow -right-[15vw] -top-[30vh] h-[70vh] w-[70vh] opacity-50" />
      <div className="em-shell relative">
        <p className="em-label flex items-center gap-3">
          <span className="text-primary">{index}</span>
          <span className="h-px w-10 bg-secondary/60" aria-hidden />
          {label}
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="text-[clamp(3.6rem,15vw,6.5rem)] leading-[0.86] sm:text-[clamp(4.5rem,12vw,9rem)] lg:col-span-8 lg:text-[clamp(6rem,10vw,10rem)]">
            {title}
            {accent ? <span className="block text-primary">{accent}</span> : null}
          </h1>
          {children || aside ? (
            <div className="lg:col-span-4 lg:pb-3">
              {children ? <div className="max-w-md text-lg leading-relaxed text-ink-soft">{children}</div> : null}
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
