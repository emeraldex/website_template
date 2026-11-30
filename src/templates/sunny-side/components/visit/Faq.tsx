'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { faqs } from '@/templates/sunny-side/data/content';

const tones = ['rgb(var(--secondary))', 'rgb(var(--mint))', 'rgb(var(--lilac))', 'rgb(var(--primary-soft))'];

/** Accordion: each question is a button with aria-expanded controlling its answer region. */
export function Faq() {
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <ul className="space-y-3">
      {faqs.map((faq, i) => {
        const expanded = open === faq.id;
        return (
          <li key={faq.id} className="ss-card overflow-hidden" style={{ borderRadius: '1.4rem' }}>
            <h3 className="font-sans text-lg font-bold">
              <button
                type="button"
                id={`ss-faq-q-${faq.id}`}
                aria-expanded={expanded}
                aria-controls={`ss-faq-a-${faq.id}`}
                onClick={() => setOpen(expanded ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                style={expanded ? { background: tones[i % tones.length] } : undefined}
              >
                {faq.question}
                <span
                  className="ss-chevron grid h-8 w-8 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-paper text-xl leading-none"
                  aria-hidden
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`ss-faq-a-${faq.id}`}
              role="region"
              aria-labelledby={`ss-faq-q-${faq.id}`}
              hidden={!expanded}
            >
              {expanded ? (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t-[3px] border-ink px-5 py-4 leading-relaxed"
                >
                  {faq.answer}
                </motion.p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
