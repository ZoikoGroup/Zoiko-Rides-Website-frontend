"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function PrivacyLocationDataSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
            Privacy &amp; Location Data
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600 font-sans">
            We explain how we use your data and what safeguards protect your privacy.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Column 1 */}
          <ScrollReveal delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-zinc-50/50 p-8 shadow-sm">
              <div>
                <h3 className="text-xl font-semibold text-zinc-900 font-sans">
                  Location &amp; Ride Tracking
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 font-sans">
                  During your ride, we collect GPS location data to enable live tracking, incident
                  detection, and emergency routing. This data is retained according to legal and
                  safety requirements, then deleted unless law enforcement requests it or an active
                  incident requires evidence retention.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-blue-200 bg-[#F0F7FF] p-4">
                <p className="text-xs text-brand-blue font-sans leading-relaxed">
                  Full details are in our Privacy Policy. You control who can see your location in
                  real-time through trip sharing settings.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Column 2 */}
          <ScrollReveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-zinc-50/50 p-8 shadow-sm">
              <div>
                <h3 className="text-xl font-semibold text-zinc-900 font-sans">
                  Data Retention &amp; Deletion
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 font-sans">
                  Trip data, location histories, and incident reports are retained only as long as
                  legally required or necessary for safety investigations and claims. We do not
                  indefinitely store granular location data.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-blue-200 bg-[#F0F7FF] p-4">
                <p className="text-xs text-brand-blue font-sans leading-relaxed">
                  Some data may be retained longer if subpoenaed by law enforcement or required by
                  court order.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
