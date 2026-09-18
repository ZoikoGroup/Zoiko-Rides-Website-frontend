"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const roleCards = [
  {
    title: "Driver",
    description:
      "An adverse action routes to Account Status, Restrictions and Appeals — never presented as final without that path.",
  },
  {
    title: "Fleet / partner",
    description:
      "A fleet-level consequence follows the partner quality and appeal path, kept separate from confidential contract terms.",
  },
  {
    title: "Business user",
    description:
      "Visibility into traveler activity stays purpose-limited — a business relationship doesn't grant broad history access.",
  },
];

export default function DriversFleetsBusinessSection() {
  return (
    <section id="drivers-fleets-business" className="w-full bg-[#f5f4f1] py-16 sm:py-24 lg:bg-[#f6f7fb]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Drivers, Fleets &amp; Business
          </span>
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px] md:tracking-[-0.4px]">
            Responsibilities scoped to your role
          </h2>
          <p className="font-['Inter'] text-[16.5px] leading-[25.58px] text-[#5a5c6b]">
            Fleet contract terms and confidential SLAs aren&apos;t generalized
            into universal community rules — each role sees what actually
            applies to it.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-3">
          {roleCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-start gap-1.5 rounded-[18px] border border-[#e4e2dc] bg-white p-7"
            >
              <h3 className="font-['Inter'] text-[17px] font-bold leading-[26.35px] tracking-[-0.17px] text-[#12131c]">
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
