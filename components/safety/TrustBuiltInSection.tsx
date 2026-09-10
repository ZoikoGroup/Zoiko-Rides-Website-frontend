"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TRUST_CARDS = [
  {
    title: "Driver Verification",
    description:
      "Every driver undergoes identity verification, background checks, and vehicle inspection before joining Zoiko.",
  },
  {
    title: "Live Ride Monitoring",
    description:
      "Real-time GPS tracking, instant communication with drivers, and automatic incident detection systems.",
  },
  {
    title: "24/7 Safety Support",
    description:
      "Our safety team is available anytime to help with incidents, questions, or concerns during your ride.",
  },
];

export function TrustBuiltInSection() {
  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
            Trust built into every ride
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600 font-sans">
            We use verification, monitoring, and support systems to keep you safe before, during,
            and after your trip.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TRUST_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.1}>
              <div className="flex h-full flex-col justify-start rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-xl font-semibold text-zinc-900 font-sans">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 font-sans">
                  {card.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
