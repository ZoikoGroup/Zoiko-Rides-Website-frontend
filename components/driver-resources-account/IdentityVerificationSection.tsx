"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function IdentityVerificationSection() {
  return (
    <section id="identity-verification" className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            Identity verification
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            Authentication and verification are separate. Let me explain what each means.
          </p>
        </div>

        {/* 2 Comparison Cards */}
        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
          {/* Card 1: Authentication */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:shadow-md">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
              Authentication
            </h3>
            <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-700">
              Signing in proves you control an identity and the linked account. It happens through secure, governed channels that protect your credentials.
            </p>

            <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-6">
              <div>
                <span className="font-sans text-base font-bold text-[#0A1128]">
                  What it means:
                </span>{" "}
                <span className="font-sans text-base text-slate-700">
                  You can access your account.
                </span>
              </div>
              <div>
                <span className="font-sans text-base font-bold text-[#0A1128]">
                  What it does not mean:
                </span>{" "}
                <span className="font-sans text-base text-slate-700">
                  You are automatically verified to drive or eligible for work in your market.
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Driver Verification */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:shadow-md">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
              Driver Verification
            </h3>
            <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-700">
              Driver verification is product-specific evidence that you meet market standards. Verification may involve identity media, background checks, or other policy-governed steps.
            </p>

            <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-6">
              <div>
                <span className="font-sans text-base font-bold text-[#0A1128]">
                  What it means:
                </span>{" "}
                <span className="font-sans text-base text-slate-700">
                  You have completed identity checks for this platform.
                </span>
              </div>
              <div>
                <span className="font-sans text-base font-bold text-[#0A1128]">
                  What it does not mean:
                </span>{" "}
                <span className="font-sans text-base text-slate-700">
                  You are automatically ready to drive. Other factors like licence, compliance and vehicle eligibility still matter.
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
