"use client";

import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StepReviewSection() {
  return (
    <section id="step-review" className="py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              STEP 6 · REVIEW
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Check everything before you create it
            </h2>
          </div>

          {/* Review Card */}
          <div className="max-w-6xl mx-auto flex flex-col gap-6">
            <div className="p-7 bg-[#F4F2EE] rounded-[20px] flex flex-col gap-6 border border-slate-200 shadow-sm">
              {/* Identity Review Item */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-xs font-bold font-heading text-[#64748B] uppercase tracking-tight">
                    IDENTITY
                  </span>
                  <a
                    href="#how-setup-works"
                    className="text-xs font-bold font-heading text-[#245DFF] hover:underline"
                  >
                    Edit
                  </a>
                </div>
                <div className="flex justify-between items-center text-sm py-1">
                  <span className="text-[#64748B] font-sans">Signed in as</span>
                  <span className="font-semibold text-[#0B1528] font-heading">Linked account</span>
                </div>
              </div>

              {/* Organization Review Item */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-xs font-bold font-heading text-[#64748B] uppercase tracking-tight">
                    ORGANIZATION
                  </span>
                  <a
                    href="#step-organization"
                    className="text-xs font-bold font-heading text-[#245DFF] hover:underline"
                  >
                    Edit
                  </a>
                </div>
                <div className="flex justify-between items-center text-sm py-1 border-b border-slate-100">
                  <span className="text-[#64748B] font-sans">Organization name</span>
                  <span className="font-semibold text-[#0B1528] font-heading">Added</span>
                </div>
                <div className="flex justify-between items-center text-sm py-1">
                  <span className="text-[#64748B] font-sans">Primary market</span>
                  <span className="font-semibold text-[#0B1528] font-heading">Selected</span>
                </div>
              </div>

              {/* Authority & Terms Review Item */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-xs font-bold font-heading text-[#64748B] uppercase tracking-tight">
                    AUTHORITY &amp; TERMS
                  </span>
                  <a
                    href="#step-authority"
                    className="text-xs font-bold font-heading text-[#245DFF] hover:underline"
                  >
                    Edit
                  </a>
                </div>
                <div className="flex justify-between items-center text-sm py-1 border-b border-slate-100">
                  <span className="text-[#64748B] font-sans">Authority confirmed</span>
                  <span className="font-semibold text-[#0B1528] font-heading">Yes</span>
                </div>
                <div className="flex justify-between items-center text-sm py-1">
                  <span className="text-[#64748B] font-sans">Terms &amp; Privacy</span>
                  <span className="font-semibold text-[#0B1528] font-heading">Agreed</span>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-center gap-2 text-xs text-[#64748B] font-sans justify-center text-center">
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                Nothing is created until you tap Create Business Account. If a submission is ever
                uncertain, we check before creating anything twice.
              </span>
            </div>

            {/* Final Submission Button */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  const outcomeSection = document.getElementById("step-outcome");
                  outcomeSection?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 shadow-sm"
              >
                Create Business Account
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
