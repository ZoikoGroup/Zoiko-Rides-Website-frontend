"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SECURITY_ITEMS = [
  "Identity documents are encrypted and access-controlled",
  "Verification results never appear in marketing analytics",
  "Your application data is not indexed or shared publicly",
  "Data retention follows strict legal and policy requirements",
  "You can request to review, update, or delete your information",
];

export function PrivacyAndSecuritySection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-10">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Privacy &amp; Security
          </h2>
        </ScrollReveal>

        {/* Protected Information Callout Card */}
        <ScrollReveal delay={0.08} className="w-full max-w-[900px]">
          <div className="p-8 sm:p-10 bg-blue-50/40 rounded-2xl border-l-4 border-blue-600 flex flex-col gap-6 shadow-xs">
            <div className="flex flex-col gap-3">
              <h3 className="text-blue-600 text-xl sm:text-2xl font-bold font-heading">
                How we protect your information
              </h3>
              <p className="text-slate-700 text-base font-normal font-sans leading-relaxed">
                We collect only the information required by approved policy and onboarding
                standards. Your sensitive data—identity documents, verification results, and
                financial information—receives special protection.
              </p>
            </div>

            {/* 5 Checkmark items */}
            <div className="flex flex-col gap-3.5">
              {SECURITY_ITEMS.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="size-5  text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="size-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-slate-700 text-base font-normal font-sans leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-blue-100/80 text-sm font-normal font-sans text-slate-600">
              Questions about your data?{" "}
              <Link href="/privacy" className="text-blue-600 font-semibold underline">
                Review our privacy policy
              </Link>{" "}
              or{" "}
              <Link
                href="/fleet-and-partner-support"
                className="text-blue-600 font-semibold underline"
              >
                contact support
              </Link>
              .
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
