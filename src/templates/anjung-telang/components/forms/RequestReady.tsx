'use client';

import { useEffect, useRef } from 'react';
import { form } from '@/templates/anjung-telang/data/copy';
import { whatsappLink } from '@/templates/anjung-telang/lib/booking';
import { record } from '@/templates/anjung-telang/lib/goals';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

/** After a form: the exact message the cafe gets, and a plain statement of what has and has not happened. */
export function RequestReady({
  lang,
  reference,
  message,
  calendar,
  onReset,
}: {
  lang: Lang;
  reference: string;
  message: string;
  calendar?: string;
  onReset: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const link = whatsappLink(message);

  useEffect(() => {
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: 'center' });
  }, []);

  const saveCalendar = () => {
    if (!calendar) return;
    const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `anjung-telang-${reference}.ics`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    record('calendar');
  };

  return (
    <div className="max-w-3xl border-l-[10px] border-secondary bg-paper px-6 py-8 sm:px-10 sm:py-10">
      <h2 ref={heading} tabIndex={-1} className="at-h2 !outline-none">
        {form.doneTitle[lang]}
      </h2>
      <p className="at-lead mt-4">{link ? form.doneLive[lang] : form.doneDemo[lang]}</p>
      <p className="mt-6 font-semibold">
        {form.ref[lang]}: <span className="tabular-nums">{reference}</span>
      </p>
      <pre className="mt-3 whitespace-pre-wrap bg-canvas p-5 font-sans leading-relaxed">{message}</pre>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className="at-btn">
            {form.send[lang]}
          </a>
        ) : null}
        {calendar ? (
          <button type="button" onClick={saveCalendar} className="at-btn" data-tone={link ? 'line' : undefined}>
            {form.calendar[lang]}
          </button>
        ) : null}
        <button type="button" onClick={onReset} className="at-link min-h-[2.75rem]">
          {form.again[lang]}
        </button>
      </div>
    </div>
  );
}
