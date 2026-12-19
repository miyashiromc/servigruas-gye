import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, TriangleAlert } from 'lucide-react';
import { FAQ_ITEMS, WAIT_SAFETY_TIPS } from '../config/business';
import { EASE_LUXURY, ScrollReveal } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      data-no-reveal
      className="bg-alabaster-mesh scroll-mt-[74px] py-20 text-[#07193B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal direction="right" className="lg:col-span-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#06183A]">
              Todo claro antes del despacho.
            </h2>

            <div className="mt-10 border-t border-slate-200 pt-7">
              <div className="flex items-center gap-2 text-[#B87E00]">
                <TriangleAlert className="h-4.5 w-4.5" aria-hidden="true" />
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                  Mientras esperas la grúa
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {WAIT_SAFETY_TIPS.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 text-[14px] leading-relaxed text-slate-600"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B82E]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#0D4EDB]"
                    >
                      <span className="font-display text-[17.5px] font-bold leading-snug text-[#06183A] sm:text-[18.5px]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[#0D4EDB] bg-[#0D4EDB] text-white'
                            : 'border-slate-300 text-[#07193B]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_LUXURY }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-[15px] leading-[1.7] text-slate-600">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
