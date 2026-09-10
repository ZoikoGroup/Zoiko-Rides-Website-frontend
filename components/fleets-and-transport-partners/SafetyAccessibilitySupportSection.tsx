"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SAFETY_CARDS = [
  {
    title: "Incident Cooperation",
    description: "Partner cooperation in safety incidents and investigations",
  },
  {
    title: "Accessibility Standards",
    description: "Accessibility capability maintenance and service standards",
  },
  {
    title: "Operational Support",
    description: "24/7 support for operational issues and incidents",
  },
  {
    title: "Human Review & Appeals",
    description: "Appeal process for safety decisions and quality reviews",
  },
];

export function SafetyAccessibilitySupportSection() {
  return (
    <section className="bg-zinc-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[550px] overflow-hidden rounded-[20px] bg-zinc-800 shadow-xl">
              <Image
                src="/images/fleets-and-transport-partners/Background (13).png"
                alt="Safety, accessibility & support"
                width={550}
                height={450}
                className="h-[380px] w-full rounded-[20px] object-cover sm:h-[450px]"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Text & Cards */}
          <ScrollReveal delay={0.15} className="lg:col-span-7">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Safety, Accessibility &amp; Support
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SAFETY_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-blue-500/20 bg-zinc-800/80 p-6 shadow-sm transition-colors hover:border-blue-500/40 hover:bg-zinc-800"
                  >
                    <h3 className="text-base font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <Link
                  href="/safety"
                  className="inline-flex items-center text-base font-semibold text-blue-300 hover:text-blue-200 hover:underline"
                >
                  View Safety Standards &rarr;
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
