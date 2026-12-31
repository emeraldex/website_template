'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { askPage as t } from '@/templates/tiga-tangkai/data/copy';
import { monthNames } from '@/templates/tiga-tangkai/data/calendar';
import { cropById, crops } from '@/templates/tiga-tangkai/data/crops';
import { route } from '@/templates/tiga-tangkai/data/site';
import { blank, check, mailLink, message, reference, type Enquiry, type Errors } from '@/templates/tiga-tangkai/lib/enquiry';
import { picture } from '@/templates/tiga-tangkai/lib/format';
import { record } from '@/templates/tiga-tangkai/lib/goals';
import type { Bi, Lang } from '@/templates/tiga-tangkai/lib/i18n';

type ControlProps = { id: string; 'aria-describedby'?: string; 'aria-invalid'?: true };

/** A label, its control, a hint and an error, tied together for screen readers. */
function Field({ id, label, hint, error, lang, children }: { id: string; label: Bi; hint?: Bi; error?: Bi; lang: Lang; children: (props: ControlProps) => React.ReactNode }) {
  const described = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ');
  return (
    <div className="tt-field" data-bad={error ? 'yes' : undefined}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label[lang]}
      </label>
      {children({ id, 'aria-describedby': described || undefined, 'aria-invalid': error ? true : undefined })}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.95rem] text-ink-soft">
          {hint[lang]}
        </p>
      ) : null}
      <Problem id={`${id}-error`} error={error} lang={lang} />
    </div>
  );
}

function Problem({ id, error, lang }: { id: string; error?: Bi; lang: Lang }) {
  return error ? (
    <p id={id} className="mt-1.5 font-semibold text-[#B3261E]">
      {error[lang]}
    </p>
  ) : null;
}

/** `onCrop` lets the page take on the colour of the crop being asked for. */
export function AskForm({ lang, onCrop }: { lang: Lang; onCrop: (crop: string) => void }) {
  const [form, setForm] = useState<Enquiry>(blank);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<{ ref: string; text: string } | null>(null);
  const root = useRef<HTMLFormElement>(null);
  const ready = useRef<HTMLHeadingElement>(null);

  const change = (next: Partial<Enquiry>) => {
    setForm((current) => ({ ...current, ...next }));
    setErrors((current) => {
      const left = { ...current };
      for (const key of Object.keys(next) as (keyof Enquiry)[]) delete left[key];
      return left;
    });
  };

  // A link from a crop, a lot or the home page fills in what the visitor was looking at.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search);
    const crop = cropById(asked.get('crop') ?? '');
    const grade = asked.get('grade') ?? '';
    if (crop) setForm((current) => ({ ...current, crop: crop.id, grade: /^[012]$/.test(grade) ? grade : '' }));
  }, []);
  useEffect(() => onCrop(form.crop), [form.crop, onCrop]);
  useEffect(() => {
    if (!done) return;
    ready.current?.focus();
    ready.current?.scrollIntoView({ block: 'center' });
  }, [done]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = check(form);
    setErrors(found);
    if (Object.keys(found).length) {
      window.requestAnimationFrame(() => {
        const first = root.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-bad="yes"] input');
        first?.focus();
        first?.scrollIntoView({ block: 'center' });
      });
      return;
    }
    const ref = reference(JSON.stringify(form));
    record('enquiry');
    setDone({ ref, text: message(form, ref, lang) });
  };

  if (done) {
    const link = mailLink(done.text, done.ref);
    return (
      <div className="tt-seam px-5 pb-8 pt-10 sm:px-9">
        <h2 ref={ready} tabIndex={-1} className="tt-h2 !outline-none">
          {t.doneTitle[lang]}
        </h2>
        <p className="tt-lead mt-4">{link ? t.doneLive[lang] : t.doneDemo[lang]}</p>
        <p className="mt-6 font-semibold">
          {t.ref[lang]}: <span className="tabular-nums">{done.ref}</span>
        </p>
        <pre className="mt-3 whitespace-pre-wrap break-words rounded bg-white p-5 font-sans leading-relaxed">{done.text}</pre>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          {link ? (
            <a href={link} className="tt-btn">
              {t.send[lang]}
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setDone(null);
              setForm(blank);
            }}
            className="tt-link min-h-[2.75rem]"
          >
            {t.again[lang]}
          </button>
        </div>
      </div>
    );
  }

  const crop = cropById(form.crop);
  const bad = Object.keys(errors).length > 0;
  const text = (key: 'place' | 'company' | 'name' | 'email' | 'phone', label: Bi, extra: { type?: string; autoComplete?: string; hint?: Bi } = {}) => (
    <Field id={`tt-${key}`} label={label} hint={extra.hint} error={errors[key]} lang={lang}>
      {(props) => <input {...props} type={extra.type ?? 'text'} autoComplete={extra.autoComplete} value={form[key]} onChange={(e) => change({ [key]: e.target.value })} />}
    </Field>
  );

  return (
    <form ref={root} noValidate onSubmit={submit} data-crop={crop?.id}>
      <h2 className="tt-h2">{t.product[lang]}</h2>
      <fieldset className="mt-6" data-bad={errors.crop ? 'yes' : undefined} aria-describedby={errors.crop ? 'tt-crop-error' : undefined}>
        <legend className="mb-1.5 font-semibold">{t.crop[lang]}</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {crops.map((item) => (
            <label key={item.id} data-crop={item.id} className="tt-choice">
              <input type="radio" name="tt-ask-crop" checked={form.crop === item.id} onChange={() => change({ crop: item.id })} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={picture(`grain-${item.id}-0`)} alt="" width={37} height={37} />
              {item.product[lang]}
            </label>
          ))}
        </div>
        <Problem id="tt-crop-error" error={errors.crop} lang={lang} />
      </fieldset>
      {crop ? (
        <fieldset className="mt-6" data-bad={errors.grade ? 'yes' : undefined} aria-describedby={errors.grade ? 'tt-grade-error' : undefined}>
          <legend className="mb-1.5 font-semibold">{t.grade[lang]}</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {crop.grades.map((item, i) => (
              <label key={item.name.en} className="tt-choice">
                <input type="radio" name="tt-ask-grade" checked={form.grade === String(i)} onChange={() => change({ grade: String(i) })} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={picture(`grain-${crop.id}-${i}`)} alt="" width={37} height={37} />
                {item.name[lang]}
              </label>
            ))}
          </div>
          <Problem id="tt-grade-error" error={errors.grade} lang={lang} />
        </fieldset>
      ) : null}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id="tt-tonnes" label={t.tonnes} hint={t.tonnesHint} error={errors.tonnes} lang={lang}>
          {(props) => <input {...props} type="number" inputMode="decimal" min={1} max={5000} value={Number.isNaN(form.tonnes) ? '' : form.tonnes} onChange={(e) => change({ tonnes: e.target.valueAsNumber })} />}
        </Field>
        <Field id="tt-often" label={t.often} lang={lang}>
          {(props) => (
            <select {...props} value={form.often} onChange={(e) => change({ often: Number(e.target.value) })}>
              {t.oftens.map((item, i) => (
                <option key={item.en} value={i}>
                  {item[lang]}
                </option>
              ))}
            </select>
          )}
        </Field>
        {text('place', t.place, { hint: t.placeHint, autoComplete: 'address-level2' })}
        <Field id="tt-when" label={t.month} lang={lang}>
          {(props) => (
            <select {...props} value={form.month} onChange={(e) => change({ month: e.target.value })}>
              <option value="">{lang === 'ms' ? 'Bila-bila masa' : 'Any time'}</option>
              {monthNames[lang].map((name, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <h2 className="tt-h2 mt-14">{t.you[lang]}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {text('company', t.company, { autoComplete: 'organization' })}
        {text('name', t.name, { autoComplete: 'name' })}
        {text('email', t.email, { type: 'email', autoComplete: 'email' })}
        {text('phone', t.phone, { type: 'tel', autoComplete: 'tel' })}
      </div>
      <div className="mt-6">
        <Field id="tt-notes" label={t.notes} error={errors.notes} lang={lang}>
          {(props) => <textarea {...props} rows={4} value={form.notes} onChange={(e) => change({ notes: e.target.value })} />}
        </Field>
      </div>
      <div className="mt-6" data-bad={errors.consent ? 'yes' : undefined}>
        <div className="flex items-start gap-3">
          <input id="tt-consent" type="checkbox" checked={form.consent} onChange={(e) => change({ consent: e.target.checked })} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'tt-consent-error' : undefined} className="mt-0.5 h-6 w-6 shrink-0 accent-primary" />
          <label htmlFor="tt-consent" className="max-w-xl">
            {t.consent[lang]}{' '}
            <Link href={route('/privacy', lang)} target="_blank" className="tt-link">
              {t.consentLink[lang]}
            </Link>
            .
          </label>
        </div>
        <Problem id="tt-consent-error" error={errors.consent} lang={lang} />
      </div>
      <button type="submit" className="tt-btn mt-8 w-full sm:w-auto">
        {t.submit[lang]}
      </button>
      <p role="alert" className="mt-3 font-semibold text-[#B3261E]">
        {bad ? t.fix[lang] : ''}
      </p>
    </form>
  );
}
