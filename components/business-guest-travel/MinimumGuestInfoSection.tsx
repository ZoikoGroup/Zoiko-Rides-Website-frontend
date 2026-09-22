"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const guestDataFields = [
  { label: "Guest name", requirement: "Required" },
  { label: "Approved contact", requirement: "Where configured" },
  { label: "Pickup & destination", requirement: "Required" },
  { label: "Timing", requirement: "Required" },
  { label: "Assistance needs", requirement: "Where applicable" },
];

export default function MinimumGuestInfoSection() {
  return (
    <section className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            MINIMUM GUEST INFORMATION
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Just enough to arrange the ride
          </h2>
        </div>

        {/* Split Content */}
        <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: 5 Field Pill Rows */}
          <div className="flex flex-col gap-3">
            {guestDataFields.map((field, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs"
              >
                <span className="font-sans text-sm font-medium text-slate-700">
                  {field.label}
                </span>
                <span className="font-['Space_Grotesk'] text-xs font-bold text-blue-600">
                  {field.requirement}
                </span>
              </div>
            ))}
          </div>

          {/* Right: Explanatory Box */}
          <div className="flex flex-col gap-3 rounded-[20px] border border-slate-200 bg-slate-100 p-6 shadow-xs sm:p-8">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-[#0A2540]">
              What &ldquo;no app required&rdquo; actually means
            </h3>
            <p className="font-sans text-sm leading-relaxed text-slate-700">
              The guest can travel without installing the app — that&apos;s the precise claim.
            </p>
            <p className="font-sans text-sm leading-relaxed text-slate-700">
              It doesn&apos;t mean no digital interaction ever happens. Exact delivery — browser link, SMS, email or mobile web — is configuration- and source-governed, and we never guarantee one specific channel.
            </p>
            <p className="font-sans text-sm leading-relaxed text-slate-700">
              Guest contact is operational data for this trip — never reused as marketing consent.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
