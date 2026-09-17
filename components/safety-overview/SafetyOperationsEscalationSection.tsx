"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const operationCards = [
  {
    title: "Safety operations",
    description: "Dedicated safety operations receive priority incidents and relevant ride context.",
  },
  {
    title: "Emergency escalation",
    description:
      "Escalation follows approved local processes. External emergency integrations are used only where authorized and tested.",
  },
];

export default function SafetyOperationsEscalationSection() {
  return (
    <section className="w-full bg-[#f5f4f1] pt-[79px] pb-20 lg:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3 px-6 sm:px-10 lg:items-center lg:gap-[30px] lg:px-[140px]">
        <div className="flex max-w-[600px] flex-col items-start gap-3 text-left lg:items-center lg:gap-5 lg:text-center">
          <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
            How it works
          </span>
          <h2 className="font-['Space_Grotesk'] text-[38px] font-bold leading-[42.56px] tracking-[-0.38px] text-[#12131c] lg:text-[40px]">
            Safety operations &amp; emergency escalation
          </h2>
        </div>

        <div className="flex w-full flex-col items-stretch gap-4 lg:flex-row">
          {/* Desktop only: mobile Figma drops the team photo entirely */}
          <div className="relative hidden h-[276px] w-full shrink-0 overflow-hidden rounded-[20px] lg:block lg:w-[577px] lg:flex-1">
            <Image
              src="/images/safety-overview/safety-operations-team-photo.jpg"
              alt="The Zoiko Rides safety operations team at the office"
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 577px"
            />
          </div>

          {/* Mobile: cards sit side-by-side; Desktop: cards stack next to the photo */}
          <div className="flex w-full flex-row gap-4 lg:w-[527px] lg:flex-1 lg:flex-col">
            {operationCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-1 flex-col gap-2 rounded-[14px] border border-[#e4e2db] bg-white p-[22px] lg:w-full lg:flex-none"
              >
                <h3 className="font-['Inter'] text-[14.5px] font-bold leading-[23.2px] text-[#12131c]">
                  {card.title}
                </h3>
                <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#4b4e57]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-[854px] rounded-[10px] bg-[#fff3d9] px-4 pt-4 pb-3 text-center lg:py-[13px]">
          <p className="font-['Inter'] text-[12px] leading-[19.2px] text-[#8a5e00]">
            We don&apos;t publish internal severity taxonomy, response-time targets, call scripts or
            operator contacts — those stay operational, not public.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
