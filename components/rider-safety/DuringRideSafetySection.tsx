"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FeatureCard {
  title: string;
  description: string;
  badge: string;
}

const features: FeatureCard[] = [
  {
    title: "Dedicated safety action",
    description:
      "Opens priority handling with your current trip context where supported. Public copy here never overstates what's live for you.",
    badge: "In-trip only",
  },
  {
    title: "Trip sharing",
    description:
      "Approved trip context can be shared with a trusted contact — only where consent, policy and configuration all permit it.",
    badge: "Consent-scoped",
  },
  {
    title: "Safety triage signals",
    description:
      "Unexpected stops, major route deviations or identity mismatches may be used as triage input — never as proof of danger by themselves.",
    badge: "Triage only",
  },
];

export default function DuringRideSafetySection() {
  return (
    <section id="during-ride" className="w-full bg-slate-50 py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
            DURING YOUR RIDE
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            What&apos;s available while you&apos;re on a trip.
          </h2>
          <p className="max-w-[760px] font-sans text-base font-normal leading-relaxed text-slate-600">
            Availability of one-tap triggering, sharing and triage signals depends on your market and current product configuration.
          </p>
        </div>

        {/* 3 Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900 sm:text-lg">
                  {feature.title}
                </h3>
                <p className="mt-2 font-sans text-xs text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-5">
                <span className="inline-flex rounded-full bg-violet-100 px-3 py-1 font-sans text-xs font-medium text-violet-600">
                  {feature.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note with dot */}
        <div className="flex items-start gap-2.5 pt-2">
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-xs bg-orange-500" />
          <p className="font-sans text-xs text-slate-600 leading-relaxed">
            Trip sharing is never continuous, unrestricted tracking, and it never exposes broader ride history — only the scope your market and consent actually authorize.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
