import type { ComponentProps, ReactNode } from 'react';
import { forwardRef } from 'react';
import { cx } from '@/templates/corner-house/lib/format';

const control =
  'w-full rounded-tile border border-secondary/35 bg-paper px-4 py-3 text-[0.95rem] text-ink ' +
  'placeholder:text-ink-soft/50 transition-colors duration-200 ' +
  'hover:border-secondary focus:border-secondary focus:outline-none ' +
  'aria-[invalid=true]:border-primary-deep';

/** Label + hint + error wrapper. Ties everything together for screen readers. */
export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="label text-ink">
        {label}
        {required ? <span className="ml-1 text-primary-deep">*</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${htmlFor}-hint`} className="text-[0.78rem] text-ink-soft/80">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="text-[0.78rem] font-medium text-primary-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, ComponentProps<'input'>>(function Input(
  { className, ...props },
  ref,
) {
  return <input ref={ref} className={cx(control, className)} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<'textarea'>>(
  function Textarea({ className, ...props }, ref) {
    return <textarea ref={ref} className={cx(control, 'min-h-[7rem] resize-y', className)} {...props} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, ComponentProps<'select'>>(function Select(
  { className, children, ...props },
  ref,
) {
  return (
    <select ref={ref} className={cx(control, 'appearance-none bg-[right_1rem_center] bg-no-repeat pr-10', className)}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' viewBox='0 0 14 9' fill='none' stroke='%237D9A63' stroke-width='1.6'%3E%3Cpath d='m1 1 6 6 6-6'/%3E%3C/svg%3E\")",
      }}
      {...props}
    >
      {children}
    </select>
  );
});
