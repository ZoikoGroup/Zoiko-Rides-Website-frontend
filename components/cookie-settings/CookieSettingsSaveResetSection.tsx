"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATUS_CARDS = [
  {
    status: "Idle",
    desc: "Nothing changed yet.",
  },
  {
    status: "Unsaved",
    desc: "Changes made, not yet saved.",
  },
  {
    status: "Saving",
    desc: "Request in flight.",
  },
  {
    status: "Saved",
    desc: "Confirmed by the authoritative source.",
  },
  {
    status: "Version conflict",
    desc: "Policy changed — reload before retry.",
  },
  {
    status: "Failed",
    desc: "Save didn't go through; your changes stay on screen.",
  },
  {
    status: "Unknown outcome",
    desc: "Timed out — refresh before safely retrying.",
  },
  {
    status: "Not shown early",
    desc: "\"Saved\" only ever appears after real acceptance.",
  },
];

export function CookieSettingsSaveResetSection() {
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleReset = () => {
    setFeedback("Reset to last saved state.");
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleSave = () => {
    setFeedback("Preferences saved successfully.");
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Save &amp; reset
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-8">
                Saving your choices
              </h2>
            </div>
          </ScrollReveal>

          {/* Action Bar */}
          <ScrollReveal delay={0.06} className="w-full max-w-[720px]">
            <div className="rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-[#F5F5F3] px-5 sm:px-6 py-4 sm:py-4.5 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                {feedback ? (
                  <span className="font-semibold text-blue-700">{feedback}</span>
                ) : (
                  "No changes to save yet."
                )}
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-gray-500 outline outline-1 outline-offset-[-1px] outline-stone-200/80 hover:bg-white hover:text-zinc-900 transition-all cursor-pointer shadow-sm"
                >
                  Reset to last saved
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-full bg-[#94B2FF] hover:bg-blue-600 px-5 py-2 text-xs font-bold text-white transition-all cursor-pointer shadow-sm"
                >
                  Save choices
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* 8 Status Lifecycle Grid */}
          <ScrollReveal delay={0.12} className="w-full max-w-[720px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {STATUS_CARDS.map((card) => (
                <div
                  key={card.status}
                  className="rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 p-3.5 bg-white flex flex-col justify-start gap-1"
                >
                  <div className="text-xs font-bold text-zinc-900 font-['Inter'] leading-5">
                    {card.status}
                  </div>
                  <div className="text-xs font-normal text-gray-600 font-['Inter'] leading-5">
                    {card.desc}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
