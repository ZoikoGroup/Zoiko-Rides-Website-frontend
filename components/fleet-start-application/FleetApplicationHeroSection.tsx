"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FileText, MapPin, CheckCircle2, ChevronDown, X, ShieldAlert } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const AVAILABLE_MARKETS = [
  { name: "San Francisco Bay Area", status: "Applications open", open: true },
  { name: "London Greater Area", status: "Waitlist open", open: false },
  { name: "Greater Manchester", status: "Review only", open: false },
  { name: "Chicago Metropolitan Area", status: "Waitlist open", open: false },
  { name: "Austin & Central Texas", status: "Coming soon", open: false },
];

export function FleetApplicationHeroSection() {
  const [selectedMarket, setSelectedMarket] = useState("San Francisco Bay Area");
  const [isMarketModalOpen, setIsMarketModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-20 border-b border-zinc-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-start items-start">
            <ScrollReveal>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl sm:text-5xl font-semibold font-heading text-zinc-900 tracking-tight leading-[1.12]">
                  Start your partnership
                  <br />
                  application
                </h1>
                <p className="max-w-xl text-base sm:text-lg text-zinc-600 font-normal leading-relaxed">
                  Tell us about your organization and operating model so we can assess fit for the selected market.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("application-form-wizard")}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#2457FF] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-600 hover:shadow-md cursor-pointer"
                >
                  Start application
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("what-to-have-ready")}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-zinc-300 bg-white px-7 py-3 text-base font-semibold text-zinc-900 transition-all duration-200 hover:bg-zinc-50 hover:border-zinc-400 cursor-pointer"
                >
                  What you’ll need
                </button>
              </div>

              {/* Informational Sub-clause */}
              <div className="mt-8 flex max-w-lg items-center gap-3 border-t border-zinc-200/80 pt-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2457FF]">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-normal">
                  Submitting this form does not approve or activate a partnership.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Hero Graphic with Floating Market Badge */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <ScrollReveal delay={0.15} className="relative w-full max-w-[580px]">
              <div className="relative aspect-[580/480] w-full overflow-hidden rounded-3xl bg-zinc-100 shadow-md">
                <Image
                  src="/images/start-application/Fleet driver leaning against a black sedan.png"
                  alt="Fleet driver with vehicle"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 580px"
                />
              </div>

              {/* Floating Market Pill Card */}
              <div className="absolute -bottom-6 left-4 sm:-bottom-8 sm:left-6 max-w-xs sm:max-w-sm rounded-2xl border border-zinc-100 bg-white p-5 shadow-[0px_18px_50px_0px_rgba(18,19,28,0.16)]">
                <div className="text-xs font-normal text-zinc-500">Applying in</div>
                <div className="mt-1 flex items-center justify-between gap-4">
                  <div className="text-lg sm:text-xl font-semibold font-heading text-zinc-900 leading-snug">
                    {selectedMarket}
                  </div>
                </div>

                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                  <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>Applications open</span>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2 text-xs">
                  <span className="text-zinc-500">We check this again before you submit.</span>
                  <button
                    type="button"
                    onClick={() => setIsMarketModalOpen(true)}
                    className="ml-2 font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                  >
                    Change market
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Market Selector Modal */}
      {isMarketModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <h3 className="text-lg font-semibold font-heading text-zinc-900">Select Operating Market</h3>
              <button
                type="button"
                onClick={() => setIsMarketModalOpen(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {AVAILABLE_MARKETS.map((m) => (
                <button
                  key={m.name}
                  type="button"
                  disabled={!m.open}
                  onClick={() => {
                    setSelectedMarket(m.name);
                    setIsMarketModalOpen(false);
                  }}
                  className={`w-full flex items-center justify-between rounded-xl p-3.5 text-left text-sm transition-all ${
                    selectedMarket === m.name
                      ? "border border-[#2457FF] bg-blue-50/60 font-semibold text-zinc-900"
                      : m.open
                      ? "border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-800"
                      : "border border-zinc-100 bg-zinc-50/50 text-zinc-400 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className={`h-4 w-4 ${selectedMarket === m.name ? "text-[#2457FF]" : "text-zinc-400"}`} />
                    <span>{m.name}</span>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                      m.open
                        ? "bg-cyan-100 text-cyan-800"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {m.status}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 text-center text-xs text-zinc-500">
              Only markets with active partnership intake can receive applications at this time.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
