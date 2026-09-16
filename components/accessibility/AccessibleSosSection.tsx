"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const features = [
  {
    title: "Large, reachable target",
    description: "Sized and placed to be easy to trigger under any input method.",
  },
  {
    title: "Keyboard & screen reader",
    description: "Fully operable with visible focus and status announcements.",
  },
  {
    title: "Non-color state",
    description: "Every state reads clearly without relying on color.",
  },
  {
    title: "Reduced motion",
    description: "No essential flashing or pulsing to trigger or notice it.",
  },
];

export default function AccessibleSosSection() {
  return (
    <section id="accessible-sos" className="w-full bg-[#12131c] py-16 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex w-full flex-col items-start gap-5">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Safety · Accessible SOS
          </span>
          <div className="flex flex-col items-start gap-3">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.32px] text-white sm:text-4xl md:text-[40px] md:leading-[42px]">
              A safety trigger that works for every input method
            </h2>
            <p className="max-w-[1011px] font-['Inter'] text-base leading-[24.8px] text-[#b7b9c8]">
              Accessible SOS attaches relevant live-trip context automatically and confirms
              only once the backend has actually acknowledged it — independent of general
              support and analytics.
            </p>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-start gap-2 rounded-[18px] border border-[#2c2e3d] bg-[#1c1e2b] px-[26px] py-[25px]"
            >
              <h3 className="font-['Space_Grotesk'] text-base font-bold leading-[24.8px] tracking-[-0.16px] text-white">
                {feature.title}
              </h3>
              <p className="font-['Inter'] text-sm leading-[21.7px] text-[#a6a8bc]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
