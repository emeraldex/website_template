'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { tracePage } from '@/templates/tiga-tangkai/data/copy';
import { cropById } from '@/templates/tiga-tangkai/data/crops';
import { estateOf } from '@/templates/tiga-tangkai/data/estates';
import { findLot, lots, type Lot } from '@/templates/tiga-tangkai/data/lots';
import { askLink, route, traceLink } from '@/templates/tiga-tangkai/data/site';
import { longDate } from '@/templates/tiga-tangkai/lib/format';
import { record } from '@/templates/tiga-tangkai/lib/goals';
import type { Bi, Lang } from '@/templates/tiga-tangkai/lib/i18n';

/** The box where a lot number goes. On the home page it leads to the tracing page. */
export function TraceBox({ lang, onTrace, error, start = '' }: { lang: Lang; onTrace?: (typed: string) => void; error?: Bi | null; start?: string }) {
  const router = useRouter();
  const [typed, setTyped] = useState(start);
  useEffect(() => setTyped(start), [start]);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (onTrace) onTrace(typed);
        else router.push(`${route(traceLink.path, lang)}?lot=${encodeURIComponent(typed.trim())}`);
      }}
    >
      <label htmlFor="tt-lot" className="block font-semibold">
        {tracePage.label[lang]}
      </label>
      <div className="tt-field mt-1.5 flex flex-wrap gap-3" data-bad={error ? 'yes' : undefined}>
        <input
          id="tt-lot"
          type="text"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          placeholder={lots[0].id}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'tt-lot-error' : undefined}
          className="!w-auto min-w-0 flex-[1_1_12rem] !text-[1.2rem] font-bold uppercase tabular-nums tracking-wide placeholder:font-normal placeholder:text-ink-soft"
        />
        <button type="submit" className="tt-btn flex-[0_0_auto] !bg-ink !text-white hover:!bg-primary-deep">
          {tracePage.submit[lang]}
        </button>
      </div>
      {error ? (
        <p id="tt-lot-error" role="alert" className="mt-2 max-w-md font-semibold text-[#B3261E]">
          {error[lang]}
        </p>
      ) : null}
    </form>
  );
}

function Story({ lot, lang }: { lot: Lot; lang: Lang }) {
  const crop = cropById(lot.crop);
  const estate = estateOf(lot.crop);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: false }), [lot.id]);
  if (!crop || !estate) return null;
  const steps: [Bi, React.ReactNode][] = [
    [tracePage.grown, `${lot.plot[lang]}, ${estate.name}, ${estate.state[lang]}`],
    [tracePage.harvested, longDate(lot.harvested, lang)],
    [tracePage.dried, lot.dried[lang]],
    [tracePage.milled, longDate(lot.milled, lang)],
    [tracePage.packed, `${longDate(lot.packed, lang)}, ${lot.bags} ${tracePage.bags[lang]} ${lot.weight} kg`],
  ];
  return (
    <article data-crop={lot.crop} className="mt-14 grid gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr] lg:items-start">
      <div className="tt-ground overflow-hidden rounded-md">
        <Pic name={`pile-${lot.crop}-${lot.grade}`} alt="" sizes="(max-width: 1023px) 92vw, 520px" fit="contain" className="aspect-[15/8]" />
        <div className="px-6 pb-7 pt-1">
          <h2 ref={heading} tabIndex={-1} className="tt-h2 tabular-nums !outline-none">
            {lot.id}
          </h2>
          <p className="tt-lead mt-2">
            {crop.product[lang]}, {crop.grades[lot.grade].name[lang].toLowerCase()}
          </p>
        </div>
      </div>
      <div>
        <dl>
          {steps.map(([label, value]) => (
            <div key={label.en} className="tt-rule grid gap-x-6 border-b py-3.5 sm:grid-cols-[9rem_1fr]">
              <dt className="font-semibold">{label[lang]}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <h3 className="tt-h3 mt-9">{tracePage.tests[lang]}</h3>
        <table className="mt-3 w-full border-collapse text-left tabular-nums">
          <thead>
            <tr className="tt-rule border-b">
              <th scope="col" className="py-2.5 pr-4 font-semibold">{tracePage.test[lang]}</th>
              <th scope="col" className="py-2.5 pr-4 font-semibold">{tracePage.result[lang]}</th>
              <th scope="col" className="py-2.5 font-semibold">{tracePage.limit[lang]}</th>
            </tr>
          </thead>
          <tbody>
            {lot.tests.map((test) => (
              <tr key={test.label.en} className="tt-rule border-b">
                <th scope="row" className="py-2.5 pr-4 font-normal">{test.label[lang]}</th>
                <td className="py-2.5 pr-4 font-bold">{test.value}</td>
                <td className="py-2.5">{test.limit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link href={`${route(askLink.path, lang)}?crop=${lot.crop}&grade=${lot.grade}`} className="tt-btn mt-8">
          {tracePage.buy[lang]}
        </Link>
      </div>
    </article>
  );
}

export function TraceLot({ lang }: { lang: Lang }) {
  const [lot, setLot] = useState<Lot | null>(null);
  const [error, setError] = useState<Bi | null>(null);
  const [start, setStart] = useState('');

  const trace = (typed: string) => {
    const found = findLot(typed);
    setLot(found ?? null);
    setError(found ? null : typed.trim() ? tracePage.none : tracePage.empty);
    if (found) {
      setStart(found.id);
      record('trace');
      window.history.replaceState(null, '', `${window.location.pathname}?lot=${found.id}`);
    }
  };

  // The page is static, so the address is read once it is in the browser.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('lot');
    if (asked) {
      setStart(asked);
      trace(asked);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="tt-shell py-14 lg:py-20">
      <div className="tt-seam max-w-3xl px-5 pb-7 pt-9 sm:px-9 sm:pb-9 sm:pt-11">
        <TraceBox lang={lang} onTrace={trace} error={error} start={start} />
        <p className="mt-6">{tracePage.tryOne[lang]}</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {lots.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => trace(item.id)} className="tt-link min-h-[2.75rem] tabular-nums">
                {item.id}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {lot ? <Story lot={lot} lang={lang} /> : null}
    </div>
  );
}
