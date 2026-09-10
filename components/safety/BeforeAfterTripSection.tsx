"use client";

import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TRIP_STAGES = [
  {
    tag: "BEFORE YOUR RIDE",
    title: "Preparation & Verification",
    items: [
      "Verify driver identity and vehicle",
      "Check driver ratings and history",
      "Share ride with trusted contacts",
      "Set your safety preferences",
    ],
  },
  {
    tag: "DURING YOUR RIDE",
    title: "Monitoring & Support",
    items: [
      "Live GPS tracking enabled",
      "Direct communication with driver",
      "Automatic incident detection",
      "Quick access to emergency help",
    ],
  },
  {
    tag: "AFTER YOUR RIDE",
    title: "Follow-up & Review",
    items: [
      "Rate driver and provide feedback",
      "Report any safety concerns",
      "Access trip history and details",
      "File claims or appeals if needed",
    ],
  },
];

export function BeforeAfterTripSection() {
  return (
    <section id="how-safety-works" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
            From before to after your trip
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600 font-sans">
            Your safety journey with Zoiko includes verification, monitoring, and support at every
            stage.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TRIP_STAGES.map((stage, idx) => (
            <ScrollReveal key={stage.tag} delay={idx * 0.1}>
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-zinc-200 bg-zinc-50/80 p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue font-sans">
                    {stage.tag}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-zinc-900 font-sans">
                    {stage.title}
                  </h3>

                  <ul className="mt-6 space-y-3.5">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full  text-emerald-600">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <span className="text-xs text-zinc-600 font-sans leading-5">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
