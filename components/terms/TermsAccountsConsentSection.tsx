"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function TermsAccountsConsentSection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Accounts, eligibility &amp; consent
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 space-y-6 max-w-3xl">
          {/* Account creation & acceptance */}
          <ScrollReveal delay={0.08}>
            <div className="flex flex-col items-start gap-2">
              <h3 className="text-lg font-bold text-zinc-900 font-['Inter'] leading-7">
                Account creation &amp; acceptance
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200/70 px-2.5 py-1 text-xs font-semibold text-zinc-600 font-['Inter']">
                <svg className="size-3 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Approved Terms text
              </span>
              <p className="mt-1 text-sm text-gray-600 font-['Inter'] leading-6">
                Using the service may require accepting a specific, versioned set of Terms. Where that&apos;s required, we record exactly which version you accepted and when.
              </p>
            </div>
          </ScrollReveal>

          {/* Privacy consent */}
          <ScrollReveal delay={0.16}>
            <div className="pt-6 border-t border-stone-200 flex flex-col items-start gap-2">
              <h3 className="text-lg font-bold text-zinc-900 font-['Inter'] leading-7">
                Privacy consent
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200/70 px-2.5 py-1 text-xs font-semibold text-zinc-600 font-['Inter']">
                <svg className="size-3 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Privacy authority
              </span>
              <p className="mt-1 text-sm text-gray-600 font-['Inter'] leading-6">
                Privacy consent is handled and versioned separately from Terms acceptance — it&apos;s never bundled with marketing consent.{" "}
                <Link href="/privacy-policy" className="text-blue-600 hover:underline font-semibold inline-flex items-center gap-1">
                  Read Privacy →
                </Link>
              </p>
            </div>
          </ScrollReveal>

          {/* Re-consent */}
          <ScrollReveal delay={0.24}>
            <div className="pt-6 border-t border-stone-200 flex flex-col items-start gap-2">
              <h3 className="text-lg font-bold text-zinc-900 font-['Inter'] leading-7">
                Re-consent
              </h3>
              <p className="mt-1 text-sm text-gray-600 font-['Inter'] leading-6">
                If we materially change the Terms in a way that requires it, we&apos;ll ask you to accept again. We don&apos;t treat simply continuing to use the app as acceptance unless that&apos;s explicitly established.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
