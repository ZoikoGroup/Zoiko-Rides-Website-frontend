"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriveLocallySearchSection() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearched(true);
    }
  };

  return (
    <section id="search-availability" className="bg-[#f8f9fa] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-['Space_Grotesk'] sm:text-4xl leading-[64px]">
              Where do you want to drive?
            </h2>
            <p className="text-base text-stone-500 font-['Inter'] leading-6 max-w-[870px]">
              Search for your city or area to check driver availability and see what you&apos;ll need to get started.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-8 rounded-2xl bg-white p-8 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] flex flex-col gap-6">
            <form onSubmit={handleSearch} className="flex flex-col gap-4">
              <div className="flex flex-col gap-3">
                <label
                  htmlFor="city-search"
                  className="text-base font-medium text-gray-900 font-['Inter'] leading-6"
                >
                  Enter your city, ZIP code, or region:
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-400">
                    <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <input
                    id="city-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g., New York, 10001, Los Angeles..."
                    className="w-full rounded-xl outline outline-2 outline-offset-[-2px] outline-zinc-300 py-3.5 pl-11 pr-4 text-base text-gray-900 placeholder-neutral-500 focus:outline-indigo-600 font-['Inter']"
                  />
                </div>
              </div>

              <div className="flex justify-start">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors font-['Space_Grotesk'] cursor-pointer"
                >
                  Check Availability
                </button>
              </div>
            </form>

            {searched && (
              <div className="rounded-xl bg-indigo-50/80 p-4 border border-indigo-100 flex items-start gap-3">
                <svg className="size-5 text-indigo-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div className="text-sm font-['Inter'] text-zinc-700">
                  <span className="font-semibold text-zinc-900">Driver onboarding is active in {query}!</span> You can start your registration application today.
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
