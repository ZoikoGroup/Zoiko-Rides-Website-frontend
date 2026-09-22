"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const roles = [
  "Traveler",
  "Arranger",
  "Guest",
  "Payer",
  "Cost center (where configured)",
  "Approval (where configured)",
];

export default function PolicyPayerAndSafetySection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-600">
            POLICY, PAYER &amp; SAFETY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Organization controls, not consumer checkout
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Traveler is never assumed to be the payer — roles stay explicit throughout.
          </p>
        </div>

        {/* Roles Pills List */}
        <div className="flex flex-wrap items-center gap-2.5">
          {roles.map((role, index) => (
            <div
              key={index}
              className="rounded-full border border-slate-200 bg-slate-50/70 px-4 py-2 font-sans text-xs font-semibold text-gray-900 shadow-sm"
            >
              {role}
            </div>
          ))}
        </div>

        {/* 3 Split Path Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Urgent Safety (Dark Theme) */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0A1128] p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
                Urgent safety
              </h3>
              <p className="font-sans text-xs leading-relaxed text-[#A5B4CB] sm:text-sm">
                Personal safety during a trip goes to the dedicated Safety path — never general support.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/safety"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 font-['Space_Grotesk'] text-sm font-bold text-[#0A1128] transition-all duration-200 hover:bg-slate-100"
              >
                Safety path
              </Link>
            </div>
          </div>

          {/* Card 2: Pickup or service issue */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md sm:p-8">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-gray-900 sm:text-xl">
                Pickup or service issue
              </h3>
              <p className="font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
                Can&apos;t find your pickup point or driver? That&apos;s Support, not Safety.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/business-support"
                className="inline-flex items-center justify-center rounded-full border border-gray-900 px-6 py-2.5 font-['Space_Grotesk'] text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-900 hover:text-white"
              >
                Support
              </Link>
            </div>
          </div>

          {/* Card 3: Billing question */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md sm:p-8">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-gray-900 sm:text-xl">
                Billing question
              </h3>
              <p className="font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
                Airport/toll/local fees shown only when returned by the pricing source — billing questions go to Business Finance.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/business-support"
                className="inline-flex items-center justify-center rounded-full border border-gray-900 px-6 py-2.5 font-['Space_Grotesk'] text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-900 hover:text-white"
              >
                Business support
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
