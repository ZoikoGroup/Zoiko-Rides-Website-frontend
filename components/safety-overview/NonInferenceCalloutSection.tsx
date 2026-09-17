"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const nonInferences = [
  {
    label: "A \"safety\" label",
    detail: "doesn't mean every ride is risk-free or guaranteed.",
  },
  {
    label: "Identity verification architecture",
    detail: "doesn't mean one specific vendor or process applies everywhere.",
  },
  {
    label: "Trip sharing existing",
    detail: "doesn't mean every rider can always share every trip.",
  },
  {
    label: "Claims architecture",
    detail: "doesn't mean a specific incident is insured or reimbursable.",
  },
  {
    label: "An accessibility model existing",
    detail: "doesn't mean every capability type is available in every service area.",
  },
  {
    label: "Community guidelines existing",
    detail: "doesn't mean specific enforcement outcomes are guaranteed.",
  },
];

export default function NonInferenceCalloutSection() {
  return (
    <section className="w-full bg-white pt-0 pb-20 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start px-6 sm:px-10 lg:px-[140px]">
        <div className="flex w-full flex-col items-start gap-2 rounded-[20px] bg-[#fff3d9] px-6 py-6 sm:px-[30px] sm:py-[26px]">
          <h3 className="font-['Space_Grotesk'] text-[15.5px] font-bold tracking-[-0.155px] text-[#8a5e00]">
            What we don&apos;t infer
          </h3>
          <p className="font-['Inter'] text-[13.5px] leading-[21.6px] text-[#8a5e00]">
            Missing source data is not evidence that a feature is absent or
            present. We distinguish &quot;not publicly established /
            market-specific / source required&quot; from &quot;not
            offered,&quot; &quot;not supported,&quot; or
            &quot;guaranteed.&quot;
          </p>

          <div className="grid w-full grid-cols-2 gap-2.5 pt-2">
            {nonInferences.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-start gap-0.5 rounded-[10px] bg-white px-4 py-3"
              >
                <span className="font-['Inter'] text-[12.5px] font-bold text-[#8a5e00]">
                  {item.label}
                </span>
                <span className="font-['Inter'] text-[12.5px] text-[#5b4200]">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
