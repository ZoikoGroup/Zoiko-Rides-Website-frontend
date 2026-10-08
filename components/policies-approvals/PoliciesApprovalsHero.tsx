"use client";

import Link from "next/link";
import { Shield, Check, Clock, MapPin, Users, Car, CreditCard, ChevronRight, Lock, LockIcon } from "lucide-react";

interface PoliciesApprovalsHeroProps {
  onFindClick?: () => void;
}

export default function PoliciesApprovalsHero({ onFindClick }: PoliciesApprovalsHeroProps) {
  return (
    <section className="relative w-full bg-white border-b border-slate-100 overflow-hidden">
      {/* Background ambient gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-blue-50/40 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading, Subtitle & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold tracking-wide uppercase">
              <Lock className="w-3.5 h-3.5" />
              Corporate Travel Governance
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#0B1528] font-heading leading-[1.12]">
              Policies &amp; approvals
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-xl font-normal leading-relaxed">
              Define travel policies and approval steps for your organization.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onFindClick}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-base transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                Find what you need
              </button>
              <Link
                href="/create-business-account"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0B1528] font-semibold text-base border border-slate-300 transition-all shadow-sm hover:border-slate-400"
              >
                Open ride policies
              </Link>
            </div>

            {/* Notice banner */}
            <div className="pt-6 border-t border-slate-200/80 max-w-xl flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
              <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                <LockIcon className="w-4 h-4" />
              </div>
              <p>
                Guidance explains how policy and approval concepts work. Organization-specific
                rules and approval actions are managed only in the authorized Zoiko Rides business
                workflow.
              </p>
            </div>
          </div>

          {/* Right Column: Floating Example Rule Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white rounded-3xl shadow-[0px_24px_60px_0px_rgba(36,87,255,0.12)] border border-slate-200/90 overflow-hidden">
              {/* Header */}
              <div className="bg-[#0B1528] px-6 py-5 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
                    Example rule
                  </div>
                  <div className="text-xl font-bold font-heading text-white">
                    Weekday team travel
                  </div>
                </div>
                <div className="px-3 py-1 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-200 text-xs font-semibold">
                  Illustration
                </div>
              </div>

              {/* Rows */}
              <div className="px-6 py-3 divide-y divide-slate-100 text-sm">
                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="w-24 font-semibold text-[#2563EB] flex items-center gap-1.5 shrink-0">
                    Who
                  </div>
                  <div className="text-slate-800 font-medium text-right sm:text-left flex-1">
                    Sales team travelers
                  </div>
                </div>

                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="w-24 font-semibold text-[#2563EB] flex items-center gap-1.5 shrink-0">
                    What
                  </div>
                  <div className="text-slate-800 font-medium text-right sm:text-left flex-1">
                    Standard and Comfort rides
                  </div>
                </div>

                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="w-24 font-semibold text-[#2563EB] flex items-center gap-1.5 shrink-0">
                    When
                  </div>
                  <div className="text-slate-800 font-medium text-right sm:text-left flex-1">
                    Weekdays, 6:00–22:00
                  </div>
                </div>

                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="w-24 font-semibold text-[#2563EB] flex items-center gap-1.5 shrink-0">
                    Where
                  </div>
                  <div className="text-slate-800 font-medium text-right sm:text-left flex-1">
                    Approved city markets
                  </div>
                </div>

                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="w-24 font-semibold text-[#2563EB] flex items-center gap-1.5 shrink-0">
                    Cost
                  </div>
                  <div className="text-slate-800 font-medium text-right sm:text-left flex-1">
                    Billed to team cost center
                  </div>
                </div>

                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="w-24 font-semibold text-[#2563EB] flex items-center gap-1.5 shrink-0">
                    Booking
                  </div>
                  <div className="text-slate-800 font-medium text-right sm:text-left flex-1">
                    Travelers and their delegates
                  </div>
                </div>
              </div>

              {/* Badges footer */}
              <div className="px-6 pt-3 pb-6 bg-slate-50/70 border-t border-slate-100 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  Within policy → books
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold">
                  Outside hours → needs approval
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
