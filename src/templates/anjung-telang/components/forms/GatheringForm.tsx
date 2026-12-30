'use client';

import { useRef, useState } from 'react';
import { Field, focusFirstError, nobody, PersonFields } from '@/templates/anjung-telang/components/forms/Fields';
import { RequestReady } from '@/templates/anjung-telang/components/forms/RequestReady';
import { form, gather } from '@/templates/anjung-telang/data/copy';
import { gatherings } from '@/templates/anjung-telang/data/gatherings';
import { checkGathering, gatheringMessage, reference, type Errors, type GatheringRequest } from '@/templates/anjung-telang/lib/booking';
import { cx } from '@/templates/anjung-telang/lib/format';
import { record } from '@/templates/anjung-telang/lib/goals';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { addDays } from '@/templates/anjung-telang/lib/time';
import { useCafeNow } from '@/templates/anjung-telang/lib/useCafeNow';

const blank: GatheringRequest = { ...nobody, kind: '', date: '', guests: 12 };

export function GatheringForm({ lang }: { lang: Lang }) {
  const now = useCafeNow();
  const [request, setRequest] = useState<GatheringRequest>(blank);
  const [errors, setErrors] = useState<Errors<GatheringRequest>>({});
  const [done, setDone] = useState<{ ref: string; message: string } | null>(null);
  const root = useRef<HTMLFormElement>(null);

  const change = (next: Partial<GatheringRequest>) => {
    setRequest((current) => ({ ...current, ...next }));
    setErrors((current) => {
      const left = { ...current };
      for (const key of Object.keys(next) as (keyof GatheringRequest)[]) delete left[key];
      return left;
    });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = checkGathering(request);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstError(root.current);
      return;
    }
    const ref = reference(JSON.stringify(request));
    const kind = gatherings.find((g) => g.id === request.kind);
    record('gathering');
    setDone({ ref, message: gatheringMessage(request, kind?.name[lang] ?? request.kind, ref, lang) });
  };

  if (done) {
    return (
      <RequestReady
        lang={lang}
        reference={done.ref}
        message={done.message}
        onReset={() => {
          setDone(null);
          setRequest(blank);
        }}
      />
    );
  }

  const bad = Object.keys(errors).length > 0;
  return (
    <form ref={root} noValidate onSubmit={submit} className="grid gap-7">
      <Field id="at-kind" label={gather.kind} error={errors.kind} lang={lang}>
        {(props) => (
          <select {...props} value={request.kind} onChange={(e) => change({ kind: e.target.value })}>
            <option value="">{lang === 'ms' ? 'Pilih satu' : 'Choose one'}</option>
            {gatherings.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name[lang]} ({g.guests[lang]})
              </option>
            ))}
          </select>
        )}
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="at-gdate" label={gather.date} error={errors.date} lang={lang}>
          {(props) => <input {...props} type="date" min={now ? addDays(now.date, 2) : undefined} value={request.date} onChange={(e) => change({ date: e.target.value })} />}
        </Field>
        <Field id="at-guests" label={gather.guests} error={errors.guests} lang={lang}>
          {(props) => (
            <input {...props} type="number" inputMode="numeric" min={7} max={60} value={Number.isNaN(request.guests) ? '' : request.guests} onChange={(e) => change({ guests: e.target.valueAsNumber })} />
          )}
        </Field>
      </div>
      <PersonFields prefix="at-gather" value={request} errors={errors} onChange={change} lang={lang} />
      <div>
        <button type="submit" className="at-btn">
          {gather.submit[lang]}
        </button>
        <p role="alert" className={cx('mt-3 font-semibold text-[#A62B1F]', !bad && 'hidden')}>
          {bad ? form.fix[lang] : ''}
        </p>
      </div>
    </form>
  );
}
