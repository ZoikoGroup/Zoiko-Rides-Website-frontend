"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const placeholderCards = [1, 2];

export default function ApprovedRuleCardsSection() {
  return (
    <section className="w-full bg-[#f6f7fb] py-16 lg:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-2.5 px-6 lg:px-[140px]">
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Approved Rule Format
          </span>
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c] lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.4px]">
            How a guideline rule is structured
          </h2>
          <p className="font-['Inter'] text-[16.5px] leading-[25.58px] text-[#5a5c6b]">
            Every operative rule carries a stable ID, an approved title and
            summary, its audience and market scope, and an effective date —
            never shown as globally scoped when that isn&apos;t actually
            approved.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 pt-10 sm:grid-cols-2">
          {placeholderCards.map((card) => (
            <div
              key={card}
              className="flex flex-col items-start rounded-[18px] border border-[#e4e2dc] bg-[#fcfcff] p-[26px]"
            >
              <span className="font-mono text-[11.5px] text-[#7b7d8a]">
                RULE ID — TBD BY POLICY REGISTRY
              </span>
              <h3 className="pt-1.5 font-['Space_Grotesk'] text-[17px] font-bold leading-[26.35px] tracking-[-0.17px] text-[#12131c]">
                [Approved rule title]
              </h3>
              <p className="pt-3 font-['Inter'] text-[14.5px] leading-[22.48px] text-[#5a5c6b]">
                [Plain-language summary of the approved rule appears here,
                sourced from the policy registry.]
              </p>

              <div className="flex flex-wrap gap-2 pt-4">
                <span className="rounded-full bg-[#eef0fd] px-2.5 py-1 font-['Inter'] text-[11.5px] font-semibold uppercase tracking-[0.345px] text-[#1a3fc4]">
                  Role scope: —
                </span>
                <span className="rounded-full bg-[#eae8e3] px-2.5 py-1 font-['Inter'] text-[11.5px] font-semibold uppercase tracking-[0.345px] text-[#5a5c6b]">
                  Market: —
                </span>
                <span className="rounded-full bg-[#eae8e3] px-2.5 py-1 font-['Inter'] text-[11.5px] font-semibold uppercase tracking-[0.345px] text-[#5a5c6b]">
                  Effective: —
                </span>
              </div>

              <span className="pt-4 font-['Inter'] text-[13.5px] font-semibold leading-[20.93px] text-[#2457ff]">
                View full rule →
              </span>
            </div>
          ))}
        </div>

        <p className="pt-6 font-['Inter'] text-[13px] italic leading-[20.15px] text-[#7b7d8a]">
          This section shows the approved card format. Actual rule text, IDs
          and scopes are supplied by the policy registry, not authored here.
        </p>
      </ScrollReveal>
    </section>
  );
}
