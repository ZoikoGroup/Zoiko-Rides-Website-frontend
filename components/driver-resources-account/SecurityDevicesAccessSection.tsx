"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function SecurityDevicesAccessSection() {
  return (
    <section id="security-and-devices" className="w-full bg-[#f8fafc] py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            Security, devices and account access
          </h2>
          <p className="max-w-[760px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            Account access is protected through secure, scoped authorization. Here&apos;s how it works at a principles level.
          </p>
        </div>

        {/* 2 Column Cards */}
        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
          {/* Card 1: Authentication factors */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
                Authentication factors
              </h3>
              <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-700">
                You prove your identity through a secure, governed authentication mechanism. The exact sign-in factors (passwords, biometric, etc.) are controlled by our security team and may vary by market.
              </p>
            </div>
            <p className="mt-6 border-t border-slate-100 pt-4 font-sans text-sm font-medium text-slate-500">
              We never ask for credentials on insecure channels or use outdated protocols.
            </p>
          </div>

          {/* Card 2: Device relationship */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
                Device relationship
              </h3>
              <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-700">
                We track which devices access your account to protect against fraud and unauthorized access. Device risk signals help us catch suspicious activity early.
              </p>
            </div>
            <p className="mt-6 border-t border-slate-100 pt-4 font-sans text-sm font-medium text-slate-500">
              The internal details of how we detect fraud are not published—that would help bad actors.
            </p>
          </div>
        </div>

        {/* Account Recovery Amber Banner */}
        <div className="w-full rounded-2xl border-l-4 border-amber-500 bg-amber-50/70 p-6 sm:p-8 shadow-sm">
          <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#0A1128]">
            Account recovery
          </h3>
          <p className="mt-2 font-sans text-base font-normal leading-7 text-slate-700 sm:text-lg">
            If you cannot access your account or suspect unauthorized activity, use the approved account recovery flow or contact support. We can help you regain access and secure your account.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
