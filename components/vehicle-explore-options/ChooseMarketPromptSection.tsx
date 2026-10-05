"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface ChooseMarketPromptSectionProps {
  onChooseMarket?: () => void;
}

export function ChooseMarketPromptSection({
  onChooseMarket,
}: ChooseMarketPromptSectionProps) {
  const handleScrollToSelector = () => {
    if (onChooseMarket) {
      onChooseMarket();
    } else {
      const el = document.getElementById("market-selector-card");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <section id="choose-market" className="w-full bg-white py-10 sm:py-12 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
            Choose a market to see your options
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="w-full p-6 sm:p-8 bg-neutral-50/80 rounded-[20px] border border-neutral-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2457FF] flex items-center justify-center shrink-0 border border-blue-100">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold font-heading text-[#12131C] leading-snug">
                  Pick your market first
                </h3>
                <p className="text-sm font-normal font-sans text-neutral-600 leading-relaxed">
                  Select a city above to see programs, participating fleets, or notification options for your area.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleScrollToSelector}
              className="h-12 px-7 bg-white hover:bg-neutral-100 active:bg-neutral-200 text-[#12131C] rounded-full border border-neutral-300 text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shrink-0"
            >
              Choose market
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
