"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Clock, Smartphone, Square, Tablet } from "lucide-react";

const DURATION_CARDS = [
  {
    title: "Session cookies",
    description: "Expire when you close the browser — no persistent duration.",
    icon: <Clock className="size-4 text-blue-600"  />,
  },
  {
    title: "Persistent cookies",
    description: "Stored for a set duration, shown per technology in the registry.",
        icon: <Square className="size-4 text-blue-600"  />,

  },
  {
    title: "Local / session storage",
    description: "Browser-based storage used by the app — governed separately from cookies.",
        icon: <Smartphone className="size-4 text-blue-600"  />,

  },
  {
    title: "Mobile SDKs & identifiers",
    description: "Mobile app technologies and device identifiers, disclosed on their own terms.",
    icon: <Tablet className="size-4 text-blue-600" strokeWidth={1.75} />,
  },
];

export function CookiesDurationStorageSection() {
  return (
    <section className="bg-[#f8f7f5] border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Duration &amp; storage
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Not all technologies work the same way
            </h2>
            <p className="mt-3 text-base text-stone-500 font-['Inter'] leading-relaxed">
              We treat these as distinct mechanisms, not interchangeable &quot;cookies.&quot;
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DURATION_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.04}>
              <div className="h-full flex flex-col justify-start rounded-2xl bg-white p-6 border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] gap-3 hover:border-stone-300 transition-colors">
                <div className="size-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  {card.icon}
                </div>
                <div className="text-sm sm:text-base font-bold text-zinc-900 font-['Space_Grotesk'] pt-1">
                  {card.title}
                </div>
                <p className="text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed">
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
