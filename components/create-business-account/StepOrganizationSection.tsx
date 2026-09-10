"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StepOrganizationSection() {
  const [orgName, setOrgName] = useState("");
  const [market, setMarket] = useState("");
  const [emailDomain, setEmailDomain] = useState("");

  return (
    <section id="step-organization" className="py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-10">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              STEP 3 · ORGANIZATION
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Tell us about your organization
            </h2>
            <p className="mt-2 text-base font-normal text-[#64748B] font-sans max-w-2xl">
              Only the minimum needed to start — you can add more detail later.
            </p>
          </div>

          {/* 2-Column Form & Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="lg:col-span-8 p-7 bg-[#F8FAFC] rounded-[20px] flex flex-col gap-5 border border-slate-200">
              {/* Field 1 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold font-heading text-[#64748B] uppercase tracking-tight">
                  ORGANIZATION NAME
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Acme Logistics Inc."
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-[10px] text-sm text-[#0B1528] font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#245DFF]"
                />
              </div>

              {/* Field 2 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold font-heading text-[#64748B] uppercase tracking-tight">
                  PRIMARY MARKET / COUNTRY
                </label>
                <select
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-[10px] text-sm text-[#0B1528] font-sans focus:outline-none focus:ring-2 focus:ring-[#245DFF]"
                >
                  <option value="">Select where your organization operates</option>
                  <option value="US">United States (US)</option>
                  <option value="UK">United Kingdom (UK)</option>
                  <option value="CA">Canada (CA)</option>
                  <option value="EU">European Union (EU)</option>
                  <option value="OTHER">Other / International</option>
                </select>
                <span className="text-xs text-[#64748B] font-sans">
                  This tells us where to check support — it isn&apos;t a guarantee of service
                  availability.
                </span>
              </div>

              {/* Field 3 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold font-heading text-[#64748B] uppercase tracking-tight">
                  WORK EMAIL DOMAIN
                </label>
                <input
                  type="text"
                  value={emailDomain}
                  onChange={(e) => setEmailDomain(e.target.value)}
                  placeholder="e.g. acmelogistics.com"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-[10px] text-sm text-[#0B1528] font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#245DFF]"
                />
              </div>

              {/* Amber Disclaimer */}
              <div className="p-3.5 bg-[#FFF7ED] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#FED7AA] flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                <p className="text-xs font-normal text-[#C2410C] font-sans leading-relaxed">
                  Selecting a market confirms where you&apos;re setting up — it does not guarantee
                  ride availability or a launch date in that market.
                </p>
              </div>
            </div>

            {/* "SO FAR" Summary Card */}
            <div className="lg:col-span-4 p-6 bg-[#0B1320] rounded-[20px] text-white flex flex-col gap-3 border border-slate-800 shadow-lg">
              <div className="text-xs font-bold font-heading text-white uppercase tracking-tight pb-2 border-b border-slate-800">
                SO FAR
              </div>

              <div className="py-2.5 border-b border-slate-800 flex justify-between items-center text-xs">
                <span className="text-[#94A3B8] font-sans">Organization</span>
                <span className="font-semibold text-white font-sans">
                  {orgName ? orgName : "Pending"}
                </span>
              </div>

              <div className="py-2.5 border-b border-slate-800 flex justify-between items-center text-xs">
                <span className="text-[#94A3B8] font-sans">Market</span>
                <span className="font-semibold text-white font-sans">
                  {market ? market : "Pending"}
                </span>
              </div>

              <div className="py-2.5 flex justify-between items-center text-xs">
                <span className="text-[#94A3B8] font-sans">Identity</span>
                <span className="font-semibold text-emerald-400 font-sans">Linked</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
