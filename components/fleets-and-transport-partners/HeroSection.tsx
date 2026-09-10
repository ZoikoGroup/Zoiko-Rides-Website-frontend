"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="relative min-h-[650px] overflow-hidden bg-zinc-900 py-14 lg:py-20">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/fleets-and-transport-partners/hero-bg.png"
          alt="Fleet background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/85 to-zinc-900/70 lg:via-zinc-950/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Text & CTAs */}
          <ScrollReveal className="lg:col-span-7">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                Fleet &amp; Transport Partners
              </span>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[48px] lg:leading-[54px]">
                Bring your fleet into a governed mobility network.
              </h1>

              <p className="mt-4 text-base font-normal leading-relaxed text-white/90 sm:text-lg sm:leading-8">
                Where partnership is available, qualified fleet operators and transport partners can
                work with Zoiko through approved integration or managed operating models, subject
                to market-specific regulatory, technical, quality, and commercial requirements.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#qualify-market"
                  className="rounded-2xl bg-brand-blue px-8 py-4 text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl"
                >
                  Check Partnership Availability
                </a>
                <Link
                  href="/contact"
                  className="rounded-2xl border-2 border-brand-blue bg-white px-8 py-4 text-base font-bold text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  Talk to Partnerships
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Qualify Your Market Card */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              id="qualify-market"
              className="w-full max-w-[485px] rounded-3xl bg-white p-7 sm:p-8 shadow-[0px_12px_24px_0px_rgba(0,0,0,0.08)] outline outline-1 outline-offset-[-1px] outline-zinc-200"
            >
              <div>
                <h2 className="text-xl font-semibold text-zinc-900">Qualify Your Market</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Check partnership opportunities in your operating region
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="market-country" className="block text-xs font-semibold text-zinc-900">
                    Country
                  </label>
                  <div className="mt-2">
                    <select
                      id="market-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 transition-colors focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                    >
                      <option value="">Select country</option>
                      <option value="UK">United Kingdom</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="market-city" className="block text-xs font-semibold text-zinc-900">
                    City / Operating Area
                  </label>
                  <div className="mt-2">
                    <input
                      id="market-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Select city"
                      className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 placeholder:text-zinc-400 transition-colors focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <span className="inline-flex items-center rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    Partnership Available
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-brand-blue py-3.5 text-center text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600 active:scale-[0.99]"
                >
                  Check Availability
                </button>

                {isSubmitted && (
                  <p className="text-xs text-emerald-600 font-medium">
                    Query submitted! Checking availability for {city || "your market"}...
                  </p>
                )}

                <div className="border-t border-zinc-200 pt-4">
                  <p className="text-xs text-zinc-500">
                    Availability depends on market and partnership configuration.
                  </p>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
