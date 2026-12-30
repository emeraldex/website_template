'use client';

import Link from 'next/link';
import { form } from '@/templates/anjung-telang/data/copy';
import { route } from '@/templates/anjung-telang/data/site';
import type { Errors, Person } from '@/templates/anjung-telang/lib/booking';
import type { Bi, Lang } from '@/templates/anjung-telang/lib/i18n';

/** A label, its control, a hint and an error, tied together for screen readers. */
export function Field({
  id,
  label,
  hint,
  error,
  lang,
  children,
}: {
  id: string;
  label: Bi;
  hint?: Bi;
  error?: Bi;
  lang: Lang;
  children: (props: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: true }) => React.ReactNode;
}) {
  const described = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ');
  return (
    <div className="at-field" data-bad={error ? 'yes' : undefined}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label[lang]}
      </label>
      {children({ id, 'aria-describedby': described || undefined, 'aria-invalid': error ? true : undefined })}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.95rem] text-ink-soft">
          {hint[lang]}
        </p>
      ) : null}
      <ErrorText id={`${id}-error`} error={error} lang={lang} />
    </div>
  );
}

export function ErrorText({ id, error, lang }: { id: string; error?: Bi; lang: Lang }) {
  return error ? (
    <p id={id} className="mt-1.5 font-semibold text-[#A62B1F]">
      {error[lang]}
    </p>
  ) : null;
}

/** Name, phone, note and PDPA consent: the same four on every form. */
export function PersonFields({
  prefix,
  value,
  errors,
  onChange,
  lang,
}: {
  prefix: string;
  value: Person;
  errors: Errors<Person>;
  onChange: (change: Partial<Person>) => void;
  lang: Lang;
}) {
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${prefix}-name`} label={form.name} error={errors.name} lang={lang}>
          {(props) => <input {...props} type="text" autoComplete="name" value={value.name} onChange={(e) => onChange({ name: e.target.value })} />}
        </Field>
        <Field id={`${prefix}-phone`} label={form.phone} hint={form.phoneHint} error={errors.phone} lang={lang}>
          {(props) => <input {...props} type="tel" autoComplete="tel" inputMode="tel" value={value.phone} onChange={(e) => onChange({ phone: e.target.value })} />}
        </Field>
      </div>
      <Field id={`${prefix}-notes`} label={form.notes} hint={form.notesHint} error={errors.notes} lang={lang}>
        {(props) => <textarea {...props} rows={3} value={value.notes} onChange={(e) => onChange({ notes: e.target.value })} />}
      </Field>
      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${prefix}-consent`}
            type="checkbox"
            checked={value.consent}
            onChange={(e) => onChange({ consent: e.target.checked })}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${prefix}-consent-error` : undefined}
            className="mt-0.5 h-6 w-6 shrink-0 accent-secondary"
          />
          <label htmlFor={`${prefix}-consent`} className="max-w-xl">
            {form.consent[lang]}{' '}
            <Link href={route('/privacy', lang)} target="_blank" className="at-link">
              {form.consentLink[lang]}
            </Link>
            .
          </label>
        </div>
        <ErrorText id={`${prefix}-consent-error`} error={errors.consent} lang={lang} />
      </div>
    </>
  );
}

export const nobody: Person = { name: '', phone: '', notes: '', consent: false };

/** Moves the reader to the first problem after a failed submit. */
export function focusFirstError(root: HTMLElement | null) {
  window.requestAnimationFrame(() => {
    const target = root?.querySelector<HTMLElement>('[aria-invalid="true"], [data-error-focus]');
    target?.focus();
    target?.scrollIntoView({ block: 'center' });
  });
}
