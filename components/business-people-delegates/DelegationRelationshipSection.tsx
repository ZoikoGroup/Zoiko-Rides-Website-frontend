"use client";

import { ShieldCheck, FileCheck2, AlertTriangle, ArrowRight } from "lucide-react";

export default function DelegationRelationshipSection() {
  return (
    <section className="w-full bg-[#0B1528] px-5 py-16 text-white sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Section Heading */}
        <div className="max-w-[680px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight sm:text-4xl">
            Delegation is a relationship, not a login
          </h2>
          <p className="mt-3 font-['Inter'] text-base font-normal leading-7 text-blue-200 sm:text-lg">
            A delegate acts for someone else within limits. Every delegated booking has six parts.
          </p>
        </div>

        {/* Core Diagram Container */}
        <div className="relative mt-12 rounded-3xl border border-blue-800/60 bg-[#0F1D38]/60 p-6 sm:p-10">
          {/* Scope Floating Pill Badge */}
          <div className="absolute -top-3.5 left-6 rounded-full border border-blue-700/60 bg-[#0B1528] px-4 py-1 text-center font-['Inter'] text-xs font-semibold text-blue-300 shadow-sm sm:left-10">
            Scope · which travelers, groups or markets
          </div>

          {/* Actor -> Action -> Subject Flow */}
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:gap-8">
            {/* Actor Card */}
            <div className="flex w-full flex-1 flex-col items-start gap-2 rounded-2xl bg-[#162544] p-6 sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 font-['Space_Grotesk'] text-base font-bold text-[#2563EB]">
                D
              </div>
              <h3 className="mt-2 font-['Space_Grotesk'] text-xl font-bold leading-tight text-white sm:text-2xl">
                Actor
              </h3>
              <p className="font-['Inter'] text-sm text-blue-200">
                Who takes the action
              </p>
            </div>

            {/* Action Connector */}
            <div className="flex flex-col items-center justify-center gap-1.5 px-4 text-center">
              <span className="font-['Inter'] text-sm font-semibold text-white sm:text-base">
                Action
              </span>
              <span className="font-['Inter'] text-xs text-blue-300">
                e.g. arrange travel
              </span>
              <div className="mt-1 flex items-center justify-center gap-1 text-blue-400">
                <div className="h-0.5 w-12 bg-blue-500 sm:w-24" />
                <ArrowRight className="h-4 w-4 text-blue-400" />
              </div>
            </div>

            {/* Subject Card */}
            <div className="flex w-full flex-1 flex-col items-start gap-2 rounded-2xl bg-[#162544] p-6 sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-100 font-['Space_Grotesk'] text-base font-bold text-[#0284C7]">
                T
              </div>
              <h3 className="mt-2 font-['Space_Grotesk'] text-xl font-bold leading-tight text-white sm:text-2xl">
                Subject
              </h3>
              <p className="font-['Inter'] text-sm text-blue-200">
                Who the travel is for
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlight Bars (Policy & Audit) */}
        <div className="mt-4 flex flex-col gap-3">
          {/* Policy Bar */}
          <div className="flex flex-col items-start gap-3 rounded-2xl bg-[#162544] px-6 py-4.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-amber-400" />
              <span className="font-['Space_Grotesk'] text-base font-bold text-white sm:text-lg">
                Policy
              </span>
            </div>
            <p className="font-['Inter'] text-sm leading-6 text-blue-100 sm:text-base">
              Your organization’s travel rules and approvals still apply to every booking.
            </p>
          </div>

          {/* Audit Bar */}
          <div className="flex flex-col items-start gap-3 rounded-2xl bg-[#162544] px-6 py-4.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-5 w-5 shrink-0 text-amber-400" />
              <span className="font-['Space_Grotesk'] text-base font-bold text-white sm:text-lg">
                Audit
              </span>
            </div>
            <p className="font-['Inter'] text-sm leading-6 text-blue-100 sm:text-base">
              Important delegated actions keep a record of who acted and for whom.
            </p>
          </div>
        </div>

        {/* Crucial Security Notice */}
        <div className="mt-4 flex items-start gap-3.5 rounded-2xl border border-amber-500/30 bg-amber-950/20 px-6 py-5 text-amber-200">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p className="font-['Inter'] text-sm leading-6 sm:text-base">
            <span className="font-bold text-white">Delegation is never</span>{" "}
            password sharing, account takeover, session sharing or unrestricted
            access to someone’s account.
          </p>
        </div>
      </div>
    </section>
  );
}
