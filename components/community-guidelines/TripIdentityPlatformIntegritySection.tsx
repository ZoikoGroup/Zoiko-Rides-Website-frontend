"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    title: "Trip integrity",
    description:
      "Booking, assignment and trip truth are governed by source records, not self-reported claims.",
  },
  {
    title: "Identity & account integrity",
    description:
      "Verification and risk signals may trigger a review — never an automatic penalty.",
  },
  {
    title: "Fraud & platform integrity",
    description:
      "Technical abuse details aren't published here; suspected misuse is routed to governed review.",
  },
];

export default function TripIdentityPlatformIntegritySection() {
  return (
    <section className="w-full bg-white py-14 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-8 px-6">
        <div className="flex flex-col items-start gap-1">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Trip, Identity &amp; Platform Integrity
          </span>
          <h2 className="pt-1 font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c]">
            Signals inform review — they don&apos;t decide guilt
          </h2>
          <p className="pt-2.5 font-['Inter'] text-[16.5px] leading-[25.58px] text-[#5a5c6b]">
            Ratings, complaints, device signals and anomaly detection can
            prompt a closer look. None of them are treated as automatic proof
            of misconduct on their own.
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-start gap-1.5 rounded-[18px] border border-[#e4e2dc] bg-white p-7"
            >
              <h3 className="font-['Space_Grotesk'] text-[17px] font-bold tracking-[-0.17px] text-[#12131c]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-[14.5px] leading-[22.48px] text-[#5a5c6b]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
