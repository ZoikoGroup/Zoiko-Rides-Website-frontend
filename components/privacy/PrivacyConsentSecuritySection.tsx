"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function PrivacyConsentSecuritySection() {
  return (
    <section id="consent-security" className="bg-white border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Consent &amp; security
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Consent, cookies &amp; how we protect data
            </h2>
          </div>
        </ScrollReveal>

        <div className="w-full max-w-4xl flex flex-col divide-y divide-stone-200/80">
          {/* Consent */}
          <ScrollReveal delay={0.05}>
            <div className="py-6 first:pt-0">
              <h3 className="text-base sm:text-lg font-bold text-zinc-900 font-['Space_Grotesk']">
                Consent
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed max-w-3xl">
                Where consent is our lawful basis for something, we explain it clearly and let you withdraw it at any time. Marketing consent is always separate, optional, and never pre-checked.
              </p>
            </div>
          </ScrollReveal>

          {/* Cookies */}
          <ScrollReveal delay={0.1}>
            <div className="py-6">
              <h3 className="text-base sm:text-lg font-bold text-zinc-900 font-['Space_Grotesk']">
                Cookies
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed max-w-3xl">
                This is a brief overview only.{" "}
                <Link
                  href="/cookies"
                  className="font-semibold text-blue-600 hover:text-blue-800 transition-colors inline-block"
                >
                  See the full Cookies notice →
                </Link>{" "}
                and{" "}
                <Link
                  href="/cookie-settings"
                  className="font-semibold text-blue-600 hover:text-blue-800 transition-colors inline-block"
                >
                  manage your preferences →
                </Link>
              </p>
            </div>
          </ScrollReveal>

          {/* Security */}
          <ScrollReveal delay={0.15}>
            <div className="py-6 last:pb-0">
              <h3 className="text-base sm:text-lg font-bold text-zinc-900 font-['Space_Grotesk']">
                Security
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed max-w-3xl">
                We apply data minimization, encryption, and purpose-based access controls, with extra safeguards for sensitive categories. No system can be guaranteed &quot;100% secure&quot; — we don&apos;t make that claim, and we don&apos;t claim an unsupported certification.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
