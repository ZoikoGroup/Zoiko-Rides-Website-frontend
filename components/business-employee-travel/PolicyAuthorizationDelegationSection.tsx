"use client";

import { UsersRound } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function PolicyAuthorizationDelegationSection() {
  const steps = [
    { num: "1", title: "Request", badgeClass: "bg-blue-600 text-white" },
    { num: "2", title: "Policy / authorization", badgeClass: "bg-gray-200 text-zinc-600" },
    { num: "3", title: "Allowed", badgeClass: "bg-gray-200 text-zinc-600" },
    { num: "!", title: "Blocked", badgeClass: "bg-rose-200 text-orange-800 font-bold" },
    { num: "4", title: "Approval required*", badgeClass: "bg-gray-200 text-zinc-600" },
  ];

  return (
    <section className="w-full bg-stone-100 py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            GOVERNED, NOT AUTOMATIC
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Policy, authorization &amp; delegation
          </h2>
          <p className="max-w-[850px] font-sans text-base font-normal leading-7 text-zinc-600">
            Policy can govern who may book, when, where, product/service class, cost attribution and approval — only where actually configured. No numeric limits or default thresholds are shown here.
          </p>
        </div>

        {/* 5-Step Flow */}
        <div className="relative w-full rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          {/* Connector Line on Desktop */}
          <div className="hidden lg:block absolute left-16 right-16 top-[52px] h-0.5 bg-stone-200" />

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {steps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-2xl font-sans text-xs font-bold shadow-sm ${step.badgeClass}`}
                >
                  {step.num}
                </div>
                <span className="mt-3 font-sans text-xs font-semibold text-zinc-900 sm:text-sm">
                  {step.title}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-stone-100 pt-3 text-left">
            <span className="font-sans text-xs text-zinc-500">
              *Only shown when an actual approval workflow is configured.
            </span>
          </div>
        </div>

        {/* Role Concept Separation Callout Card */}
        <div className="flex w-full items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <UsersRound className="w-4 h-4" />
          </div>
          <p className="font-sans text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Traveler, arranger/delegate, administrator, payer and approver are distinct concepts — one person may hold more than one role, but the roles themselves are never collapsed together.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
