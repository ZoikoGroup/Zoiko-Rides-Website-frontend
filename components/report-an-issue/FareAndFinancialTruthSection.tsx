"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function FareAndFinancialTruthSection() {
  return (
    <section id="financial-truth" className="w-full bg-gray-950 py-16 sm:py-20 lg:py-24 text-white">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-5 px-6 sm:px-10 lg:px-16">
        {/* Subtitle */}
        <div className="pb-0.5">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-gray-400">
            SUPPORT, KEPT SEPARATE FROM FINANCIAL TRUTH
          </span>
        </div>

        {/* Title */}
        <div className="max-w-[600px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-white sm:text-4xl">
            Fare, receipt &amp; financial issues
          </h2>
        </div>

        {/* 2 Comparison Cards */}
        <div className="grid grid-cols-1 items-start gap-4 pt-1.5 md:grid-cols-2">
          {/* Card 1: What Support can do */}
          <div className="flex flex-col gap-2.5 rounded-[20px] border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-[2px]">
            <h3 className="font-['Space_Grotesk'] text-base font-bold leading-6 text-white">
              What Support can do
            </h3>
            <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-400">
              Show the authoritative recorded quote, fare and receipt context where you&apos;re authorized to see it, and help you understand what happened on a trip.
            </p>
            <div className="border-t border-gray-800 pt-2.5">
              <p className="font-['Inter'] text-xs font-normal leading-5 text-slate-300">
                Support explains the record — it doesn&apos;t rewrite it.
              </p>
            </div>
          </div>

          {/* Card 2: What routes to Finance / Ledger */}
          <div className="flex flex-col gap-2.5 rounded-[20px] border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-[2px]">
            <h3 className="font-['Space_Grotesk'] text-base font-bold leading-6 text-white">
              What routes to Finance / Ledger
            </h3>
            <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-400">
              Any money-changing action — a refund, credit or adjustment — goes through governed Finance/Ledger workflows, not a support agent&apos;s discretion.
            </p>
            <div className="border-t border-gray-800 pt-2.5">
              <p className="font-['Inter'] text-xs font-normal leading-5 text-slate-300">
                &quot;A case marked resolved doesn&apos;t mean money moved — only Finance confirms that.&quot;
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
