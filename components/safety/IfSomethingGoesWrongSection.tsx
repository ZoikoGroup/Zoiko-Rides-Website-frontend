"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const RESOLUTION_STEPS = [
  {
    step: "1",
    title: "Report & Investigation",
    description:
      "Report any incident or concern through the app. Our team investigates every report thoroughly and impartially.",
    note: "Investigation process typically completes within 7-14 business days.",
  },
  {
    step: "2",
    title: "Appeal & Review",
    description:
      "If you disagree with an outcome, you can appeal for a human review by a different member of our safety team.",
    note: "Human appeal reviews are prioritized for all significant safety matters.",
  },
  {
    step: "3",
    title: "Insurance & Claims",
    description:
      "For eligible incidents, we coordinate with our insurance partners. Claims processes are separate from safety reviews.",
    note: "Insurance coverage details vary by policy and jurisdiction.",
  },
];

export function IfSomethingGoesWrongSection() {
  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
            If something goes wrong
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600 font-sans">
            We have clear processes to handle reports, investigations, and claims fairly and
            transparently.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {RESOLUTION_STEPS.map((s, idx) => (
            <ScrollReveal key={s.step} delay={idx * 0.1}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <span className="text-3xl font-bold text-brand-blue font-sans">
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-900 font-sans">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 font-sans">
                    {s.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-zinc-100 pt-3">
                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                    {s.note}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
