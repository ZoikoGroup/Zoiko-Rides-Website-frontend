"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ReviewSubmitAndStatusSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const handleEdit = () => {
    const detailsSection = document.getElementById("topic-details");
    if (detailsSection) {
      detailsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="review-submit-status" className="w-full bg-stone-100 py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-3 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="pb-0.5">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
            ONE LAST LOOK, THEN AN HONEST STATUS
          </span>
        </div>

        <div className="max-w-[600px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            Review, submit &amp; track your case
          </h2>
        </div>

        <div className="max-w-[620px]">
          <p className="font-['Inter'] text-base font-normal leading-7 text-zinc-600">
            Submission is idempotent — you won&apos;t create duplicate cases by resubmitting, and &quot;Received&quot; only ever appears after durable acceptance.
          </p>
        </div>

        {/* 2 Cards Grid */}
        <div className="grid grid-cols-1 items-start gap-11 pt-3 lg:grid-cols-12">
          {/* Left Column: Review your report */}
          <div className="flex flex-col rounded-[20px] border border-stone-200 bg-white p-6 shadow-xs lg:col-span-6">
            <div className="pb-4">
              <h3 className="font-['Space_Grotesk'] text-base font-bold leading-6 text-zinc-900">
                Review your report
              </h3>
            </div>

            {/* Row 1: Topic */}
            <div className="flex items-start justify-between border-b border-stone-200 py-3 font-['Inter'] text-sm">
              <span className="text-zinc-500">Topic</span>
              <span className="font-semibold text-zinc-900 text-right">Fare, receipt or charge</span>
            </div>

            {/* Row 2: Trip */}
            <div className="flex items-start justify-between border-b border-stone-200 py-3 font-['Inter'] text-sm">
              <span className="text-zinc-500">Trip</span>
              <span className="font-semibold text-zinc-900 text-right">Riverside Mall → Downtown Transit Center</span>
            </div>

            {/* Row 3: Reason */}
            <div className="flex items-start justify-between border-b border-stone-200 py-3 font-['Inter'] text-sm">
              <span className="text-zinc-500">Reason</span>
              <span className="font-semibold text-zinc-900 text-right">Charged twice</span>
            </div>

            {/* Row 4: Attachment */}
            <div className="flex items-start justify-between border-b border-stone-200 py-3 font-['Inter'] text-sm">
              <span className="text-zinc-500">Attachment</span>
              <span className="font-semibold text-zinc-900 text-right">1 receipt screenshot</span>
            </div>

            {/* Row 5: Data use */}
            <div className="flex items-start justify-between border-b border-stone-200 py-3 font-['Inter'] text-sm">
              <span className="text-zinc-500">Data use</span>
              <span className="font-semibold text-zinc-900 text-right">Purpose-filtered, see Privacy below</span>
            </div>

            {/* Action Buttons */}
            {isSubmitted ? (
              <div className="mt-5 flex items-center justify-center rounded-xl bg-emerald-50 py-3.5 text-center text-sm font-semibold text-emerald-700">
                ✓ Report submitted! Case #SC-40213 is now active.
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3 pt-5 sm:flex-nowrap">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 rounded-full bg-blue-600 px-6 py-3.5 text-center font-['Inter'] text-base font-bold text-white shadow-xs transition hover:bg-blue-500 active:scale-98 cursor-pointer"
                >
                  Submit report
                </button>
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex-1 rounded-full border border-zinc-900 bg-white px-6 py-3.5 text-center font-['Inter'] text-base font-bold text-zinc-900 transition hover:bg-zinc-50 active:scale-98 cursor-pointer"
                >
                  Edit details
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Case status */}
          <div className="flex flex-col gap-1 rounded-[20px] bg-gray-900 p-6 text-white shadow-md lg:col-span-6">
            <div>
              <h3 className="font-['Space_Grotesk'] text-base font-bold leading-6 text-white">
                Case status
              </h3>
              <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-400">
                Case #SC-40213 · separate from trip &amp; finance records
              </p>
            </div>

            {/* 3 Step Timeline */}
            <div className="flex flex-col py-3.5">
              {/* Step 1: Received */}
              <div className="relative flex items-start gap-3.5 pb-6">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </div>
                <div className="absolute left-[11px] top-[26px] h-10 w-0.5 bg-gray-800" />
                <div className="flex flex-col">
                  <span className="font-['Inter'] text-sm font-bold leading-5 text-white">
                    Received
                  </span>
                  <span className="font-['Inter'] text-xs font-normal leading-5 text-gray-400">
                    Durably accepted — confirmed just now.
                  </span>
                </div>
              </div>

              {/* Step 2: In review */}
              <div className="relative flex items-start gap-3.5 pb-6">
                <div className="h-6 w-6 shrink-0 rounded-xl bg-blue-600" />
                <div className="absolute left-[11px] top-[26px] h-10 w-0.5 bg-gray-800" />
                <div className="flex flex-col">
                  <span className="font-['Inter'] text-sm font-bold leading-5 text-white">
                    In review
                  </span>
                  <span className="font-['Inter'] text-xs font-normal leading-5 text-gray-400">
                    Routed to the right team for your topic.
                  </span>
                </div>
              </div>

              {/* Step 3: Outcome shared */}
              <div className="flex items-start gap-3.5 min-h-11">
                <div className="h-6 w-6 shrink-0 rounded-xl border border-gray-800 bg-gray-900" />
                <div className="flex flex-col">
                  <span className="font-['Inter'] text-sm font-bold leading-5 text-white">
                    Outcome shared
                  </span>
                  <span className="font-['Inter'] text-xs font-normal leading-5 text-gray-400">
                    You&apos;ll be notified here and by your contact preference.
                  </span>
                </div>
              </div>
            </div>

            {/* Yellow / Amber Note Banner */}
            <div className="rounded-[10px] border border-yellow-500/30 bg-yellow-500/10 px-3.5 py-3">
              <p className="font-['Inter'] text-xs font-normal leading-5 text-orange-300">
                Case status reflects this report only — any related Trip, Finance or Safety Case status is shown separately and may move at a different pace.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
