"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function TermsPaymentReceiptsSection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Price, payment, receipts &amp; adjustments
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Payment mechanics are handled by our payment systems — the Terms describe your obligations, not the processing detail.
            </p>
          </div>
        </ScrollReveal>

        {/* Stacked Card */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-3xl rounded-xl bg-white border border-stone-200 divide-y divide-stone-200 shadow-sm overflow-hidden">
            <div className="p-4 sm:px-6 sm:py-4">
              <div className="text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                Quotes
              </div>
              <div className="mt-1 text-sm text-gray-600 font-['Inter'] leading-5">
                A confirmed quote is versioned and fixes the total, currency, and applicable fees for that booking.
              </div>
            </div>

            <div className="p-4 sm:px-6 sm:py-4">
              <div className="text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                Receipts
              </div>
              <div className="mt-1 text-sm text-gray-600 font-['Inter'] leading-5">
                Receipt and invoice details reflect the confirmed legal issuer for your booking and market.
              </div>
            </div>

            <div className="p-4 sm:px-6 sm:py-4">
              <div className="text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                Adjustments &amp; refunds
              </div>
              <div className="mt-1 text-sm text-gray-600 font-['Inter'] leading-6">
                Any adjustment is reason-coded and evidenced. We don&apos;t state a refund amount, eligibility, or timing here — see{" "}
                <Link href="/ride-help" className="text-blue-600 hover:underline font-semibold inline-flex items-center gap-1">
                  Payments help →
                </Link>{" "}
                for your specific case.
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
