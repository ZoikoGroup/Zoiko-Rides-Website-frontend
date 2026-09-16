"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const steps = [
  {
    label: "Status",
    title: "Unmatched",
    description: "No verified vehicle currently meets the requirement in this area.",
    highlighted: false,
  },
  {
    label: "Response",
    title: "Approved alternative",
    description: "An alternative is offered only where it's an approved option — never invented on the spot.",
    highlighted: true,
  },
  {
    label: "Fallback",
    title: "Support path",
    description: "Where no alternative exists, you're routed to support rather than left at a dead end.",
    highlighted: false,
  },
];

export default function WhenNoMatchIsAvailableSection() {
  return (
    <section className="w-full bg-[#f5f4f1] py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex max-w-[720px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            When No Match Is Available
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.4px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px]">
            Told truthfully — never quietly downgraded
          </h2>
          <p className="font-['Inter'] text-base leading-relaxed text-[#5a5c6b] sm:text-[16.5px] sm:leading-[25.58px]">
            An unmatched or unknown status is never resolved by silently dropping your
            requirement. You&apos;re shown what&apos;s actually true, with a real next step.
          </p>
        </div>

        <div className="flex w-full flex-col items-stretch gap-0 lg:flex-row lg:items-stretch">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col items-stretch lg:flex-row">
              <div
                className={`flex w-full flex-col items-start gap-1.5 rounded-[14px] border px-[18px] pt-[21px] pb-[22px] lg:w-[357px] ${
                  step.highlighted
                    ? "border-[#2457ff] bg-[#eef0fd]"
                    : "border-[#e4e2dc] bg-white"
                }`}
              >
                <span className="font-['Inter'] text-[11px] font-bold uppercase tracking-[0.44px] text-[#2457ff]">
                  {step.label}
                </span>
                <h3 className="pt-1 font-['Space_Grotesk'] text-[15px] font-bold leading-[23.25px] text-[#12131c]">
                  {step.title}
                </h3>
                <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#5a5c6b]">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="flex shrink-0 items-center justify-center py-2 lg:w-11 lg:py-[58px] lg:px-2">
                  <span className="font-['Inter'] text-base text-[#c3c1ba] lg:rotate-0">
                    <span className="hidden lg:inline">→</span>
                    <span className="inline lg:hidden">↓</span>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
