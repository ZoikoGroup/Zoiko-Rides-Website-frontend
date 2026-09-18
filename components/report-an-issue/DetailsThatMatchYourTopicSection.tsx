"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const REASONS = [
  "Charged twice",
  "Wrong fare shown",
  "Unexpected fee",
  "Promo not applied",
];

const STEPS = [
  {
    num: "1",
    title: "Category & reason",
    desc: "A short, plain-language list scoped to the topic you picked — e.g. lost-item category, fare reason, or service impact.",
  },
  {
    num: "2",
    title: "Impact",
    desc: "What actually happened, in structured terms — reduces wrong routing before anyone reads free text.",
  },
  {
    num: "3",
    title: "Optional details",
    desc: "A short, constrained note for anything the structured fields didn't capture.",
  },
];

export default function DetailsThatMatchYourTopicSection() {
  const [selectedReason, setSelectedReason] = useState("Charged twice");
  const [detailsText, setDetailsText] = useState("");

  return (
    <section id="topic-details" className="w-full bg-slate-50 py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:items-center lg:gap-14">
          {/* Left Column: Heading, Subtitle and 3 Numbered Steps */}
          <div className="flex w-full flex-1 flex-col items-start gap-10 lg:max-w-[620px]">
            {/* Header Content */}
            <div className="flex flex-col items-start gap-3">
              <div className="pb-1">
                <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
                  ONLY WHAT&apos;S RELEVANT, IN ORDER
                </span>
              </div>
              <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                Details that match your topic
              </h2>
              <p className="font-['Inter'] text-base font-normal leading-7 text-zinc-600">
                Structured reason and impact fields come first — free text is optional, constrained, and never mined for analytics.
              </p>
            </div>

            {/* 3 Steps */}
            <div className="flex w-full flex-col gap-4">
              {STEPS.map((step) => (
                <div key={step.num} className="flex items-start gap-3.5">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-['Inter'] text-xs font-bold text-white shadow-xs">
                    {step.num}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-['Inter'] text-base font-semibold text-zinc-900">
                      {step.title}
                    </h3>
                    <p className="font-['Inter'] text-xs font-normal leading-5 text-zinc-600">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Card */}
          <div className="flex w-full flex-1 flex-col gap-5 rounded-[20px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:max-w-[540px]">
            {/* Top Pill Selection Area */}
            <div className="flex flex-col gap-2.5">
              <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wide text-zinc-900">
                WHAT HAPPENED
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {REASONS.map((reason) => {
                  const isSelected = selectedReason === reason;
                  return (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setSelectedReason(reason)}
                      className={`rounded-full px-4 py-2 font-['Inter'] text-xs font-semibold transition cursor-pointer ${
                        isSelected
                          ? "bg-emerald-50 border border-blue-600 text-blue-600 shadow-2xs"
                          : "border border-stone-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
                      }`}
                    >
                      {reason}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Details (Optional) Area */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="issue-details"
                className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wide text-zinc-900"
              >
                ADD DETAILS (OPTIONAL)
              </label>
              <textarea
                id="issue-details"
                rows={3}
                maxLength={300}
                value={detailsText}
                onChange={(e) => setDetailsText(e.target.value)}
                placeholder="Describe what you noticed on the receipt..."
                className="w-full rounded-[10px] border border-stone-200 bg-white p-3.5 font-['Inter'] text-xs font-normal text-zinc-800 placeholder-zinc-500 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
              <div className="flex justify-end">
                <span className="font-['Inter'] text-xs font-normal text-zinc-500">
                  {detailsText.length} / 300
                </span>
              </div>
            </div>

            {/* Sensitive Data Notice Banner */}
            <div className="rounded-[10px] bg-orange-100 px-3.5 py-2.5">
              <p className="font-['Inter'] text-xs font-normal leading-5 text-yellow-700">
                Please don&apos;t include payment card numbers or other sensitive information here.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
