"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StepAuthoritySection() {
  const [termsExpanded, setTermsExpanded] = useState(true);
  const [privacyExpanded, setPrivacyExpanded] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <section id="step-authority" className="relative overflow-hidden py-20 bg-[#0B111E] text-white">
      {/* Background image backdrop */}
      <div className="absolute inset-0  pointer-events-none">
        <Image
          src="/images/create-business-account/Section - 05 AUTHORITY, TERMS & DISCLOSURES.png"
          alt=""
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 " />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-10 max-w-2xl">
            <div className="text-xs font-semibold tracking-tight text-indigo-300 font-heading uppercase">
              STEP 4 · AUTHORITY &amp; TERMS
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading leading-tight">
              A few things to confirm
            </h2>
            <p className="mt-2 text-base font-normal text-slate-300 font-sans">
              Only what&apos;s actually required — nothing invented for the sake of a longer form.
            </p>
          </div>

          {/* Accordion / Terms list */}
          <div className="flex flex-col gap-3.5 max-w-4xl text-zinc-900">
            {/* Item 1 */}
            <div className="px-5 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex justify-between items-center shadow-xs">
              <span className="text-sm font-bold text-[#0B1528] font-heading">
                Authority to set up this account
              </span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* Item 2 (Expanded) */}
            <div className="px-5 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col gap-3 shadow-xs">
              <button
                type="button"
                onClick={() => setTermsExpanded(!termsExpanded)}
                className="flex justify-between items-center w-full text-left"
              >
                <span className="text-sm font-bold text-[#0B1528] font-heading">
                  Zoiko for Business Terms of Service
                </span>
                {termsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {termsExpanded && (
                <div className="pt-3 border-t border-slate-100 text-xs text-[#64748B] font-sans leading-relaxed">
                  The current, versioned Business terms — review our standard organizational agreement,
                  commercial responsibilities, trip authorization frameworks, and data governance
                  before continuing.
                </div>
              )}
            </div>

            {/* Item 3 */}
            <div className="px-5 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col gap-3 shadow-xs">
              <button
                type="button"
                onClick={() => setPrivacyExpanded(!privacyExpanded)}
                className="flex justify-between items-center w-full text-left"
              >
                <span className="text-sm font-bold text-[#0B1528] font-heading">
                  Privacy &amp; data handling
                </span>
                {privacyExpanded ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {privacyExpanded && (
                <div className="pt-3 border-t border-slate-100 text-xs text-[#64748B] font-sans leading-relaxed">
                  Zoiko protects organizational privacy by ensuring trip data, billing details, and
                  driver ratings are strictly partitioned and accessible solely to designated account
                  administrators.
                </div>
              )}
            </div>

            {/* Checkbox Card */}
            <div className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex items-start gap-3.5 shadow-xs">
              <input
                type="checkbox"
                id="terms-check"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#245DFF] focus:ring-[#245DFF]"
              />
              <label htmlFor="terms-check" className="text-xs text-[#64748B] font-sans leading-5 cursor-pointer">
                I confirm I&apos;m authorized to set up this account, and I agree to the current{" "}
                <Link href="/legal/terms" className="text-[#245DFF] font-semibold font-heading hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/legal/privacy" className="text-[#245DFF] font-semibold font-heading hover:underline">
                  Privacy Policy
                </Link>
                . (Marketing updates are a separate, unchecked choice — never bundled here.)
              </label>
            </div>

            {/* Continue CTA */}
            <div className="pt-2">
              <a
                href="#step-review"
                className={`inline-block px-8 py-3.5 rounded-[999px] text-base font-semibold font-heading transition-all duration-200 shadow-sm ${
                  agreed
                    ? "bg-[#245DFF] hover:bg-blue-600 text-white cursor-pointer"
                    : "bg-[#245DFF] text-white cursor-not-allowed"
                }`}
              >
                Continue
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
