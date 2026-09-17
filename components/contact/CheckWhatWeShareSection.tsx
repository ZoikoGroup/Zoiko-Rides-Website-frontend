"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface CheckWhatWeShareProps {
  onBack?: () => void;
  onSubmit?: () => void;
}

export default function CheckWhatWeShareSection({ onBack, onSubmit }: CheckWhatWeShareProps) {
  const [consentGiven, setConsentGiven] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEditClick = () => {
    const formSection = document.getElementById("message-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = () => {
    if (!consentGiven) return;
    setIsSubmitted(true);
    const confirmationSection = document.getElementById("confirmation-section");
    if (confirmationSection) {
      confirmationSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="review-section" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-16 lg:px-16">
        {/* Left Column: Heading & Description */}
        <div className="flex flex-1 flex-col items-start gap-3">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Before you send
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Check what we&apos;ll share
          </h2>
          <p className="max-w-[440px] font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
            Nothing is sent until you confirm — you can go back and edit anything below.
          </p>
        </div>

        {/* Right Column: Review Details Card */}
        <div className="w-full max-w-[640px] flex-1 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col">
            {/* Role Row */}
            <div className="flex items-center justify-between border-b border-stone-200 py-3.5">
              <span className="font-['Inter'] text-xs font-normal text-gray-500">Role</span>
              <div className="flex items-center gap-2">
                <span className="font-['Inter'] text-sm font-semibold text-zinc-900">Rider</span>
                <button
                  type="button"
                  onClick={handleEditClick}
                  className="font-['Inter'] text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </div>
            </div>

            {/* Channel Row */}
            <div className="flex items-center justify-between border-b border-stone-200 py-3.5">
              <span className="font-['Inter'] text-xs font-normal text-gray-500">Channel</span>
              <span className="font-['Inter'] text-sm font-semibold text-zinc-900">Contact form</span>
            </div>

            {/* Linked Context Row */}
            <div className="flex items-center justify-between border-b border-stone-200 py-3.5">
              <span className="font-['Inter'] text-xs font-normal text-gray-500">Linked context</span>
              <div className="flex items-center gap-2">
                <span className="font-['Inter'] text-sm font-semibold text-zinc-900">Tue, 9 Sep ride</span>
                <button
                  type="button"
                  onClick={handleEditClick}
                  className="font-['Inter'] text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </div>
            </div>

            {/* Message Row */}
            <div className="flex items-start justify-between border-b border-stone-200 py-3.5">
              <span className="pt-0.5 font-['Inter'] text-xs font-normal text-gray-500">Message</span>
              <div className="flex max-w-[320px] items-start gap-2 text-right">
                <span className="font-['Inter'] text-sm font-medium text-gray-600 italic line-clamp-2">
                  &ldquo;My driver took a longer route than expected…&rdquo;
                </span>
                <button
                  type="button"
                  onClick={handleEditClick}
                  className="shrink-0 font-['Inter'] text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </div>
            </div>

            {/* Attachment Row */}
            <div className="flex items-center justify-between border-b border-stone-200 py-3.5">
              <span className="font-['Inter'] text-xs font-normal text-gray-500">Attachment</span>
              <span className="font-['Inter'] text-sm font-medium text-gray-500">None</span>
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3 pt-5">
              <button
                type="button"
                onClick={() => setConsentGiven(!consentGiven)}
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                  consentGiven
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-neutral-400 bg-white"
                }`}
                aria-label="Consent checkbox"
              >
                {consentGiven && <Check className="h-3 w-3 stroke-[3]" />}
              </button>
              <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-600">
                I understand this message and linked context will be shared with Zoiko support to help resolve my request.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-7">
              <button
                type="button"
                onClick={handleEditClick}
                className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-6 py-3.5 font-['Inter'] text-base font-semibold text-zinc-900 shadow-2xs transition-all hover:bg-stone-50 active:scale-95 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!consentGiven}
                className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-md shadow-blue-600/25 transition-all duration-150 cursor-pointer ${
                  consentGiven
                    ? "bg-blue-600 hover:bg-blue-500 active:scale-95"
                    : "bg-blue-400 cursor-not-allowed opacity-60"
                }`}
              >
                Submit request
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
