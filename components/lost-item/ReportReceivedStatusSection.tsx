"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ReportReceivedStatusSection() {
  return (
    <section id="report-status" className="w-full scroll-mt-20 bg-[#F5F4F1] py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center px-6 sm:px-10 lg:px-16">
        {/* Status Confirmation Card */}
        <div className="flex w-full max-w-[520px] flex-col items-center gap-3 rounded-[20px] border border-stone-200 bg-white p-8 text-center shadow-xs sm:p-11">
          {/* Emerald Check Icon */}
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-50">
            <Check className="h-6 w-6 stroke-[2.5] text-green-800" />
          </div>

          <h3 className="pt-2 font-['Space_Grotesk'] text-2xl font-bold text-zinc-900">
            Your report was received
          </h3>

          <p className="max-w-[420px] font-['Inter'] text-sm font-normal leading-6 text-gray-600">
            This only appears once our support system has actually accepted your report — we won&apos;t say it&apos;s been sent to a driver or resolved until that&apos;s true.
          </p>

          {/* Reference & Status */}
          <div className="mt-2 flex w-full flex-wrap items-center justify-center gap-1 rounded-[10px] bg-stone-100 px-4 py-3 font-['Inter'] text-xs text-gray-600">
            <span>Reference</span>
            <span className="font-['Space_Grotesk'] font-bold text-zinc-900">
              ZR-LOST-•••156
            </span>
            <span>· Status:</span>
            <span className="font-['Space_Grotesk'] font-bold text-zinc-900">
              Received
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href="#step-1"
              className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-6 py-3.5 font-['Inter'] text-base font-semibold text-zinc-900 shadow-2xs transition-all hover:bg-stone-50 active:scale-95"
            >
              Back to Lost item
            </Link>
            <button
              type="button"
              onClick={() => alert("Tracking report details for ZR-LOST-•••156")}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:bg-blue-500 active:scale-95 cursor-pointer"
            >
              Track this report
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
