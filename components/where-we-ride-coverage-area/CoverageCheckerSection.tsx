"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function CoverageCheckerSection() {
  return (
    <section
      id="coverage-checker"
      className="w-full bg-[#f5f6f8] py-12 lg:bg-[#fbfcff] lg:py-16"
    >
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-[56px] lg:items-center lg:px-[140px]">
        <div className="flex flex-col items-start gap-2 text-left lg:items-center lg:text-center">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29] lg:text-[40px] lg:leading-[64px]">
            Check your location
          </h2>
          <p className="max-w-[568px] font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Enter a location or use your device&apos;s location to see
            coverage in your area.
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full flex-col items-start gap-6 rounded-2xl bg-white p-12 shadow-[0px_2px_4px_rgba(0,0,0,0.08)] lg:gap-4"
        >
          <label htmlFor="coverage-location" className="sr-only">
            Address, neighborhood, or zip code
          </label>
          <input
            id="coverage-location"
            type="text"
            placeholder="Enter address, neighborhood, or zip code..."
            className="w-full rounded-xl border-2 border-[#d1d3d8] px-4 py-3.5 font-['Inter'] text-[15px] text-[#1a1d29] placeholder:text-[#757575] focus:border-[#4a5fd9] focus:outline-none"
          />

          <div className="flex w-full flex-col items-end gap-6 lg:w-auto lg:flex-row lg:flex-wrap lg:items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#4a5fd9] px-8 py-3.5 font-['Inter'] text-sm font-bold text-white transition-colors hover:bg-[#3d4fc4] lg:w-auto"
            >
              Check coverage
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border-2 border-[#d1d3d8] bg-[#f5f6f8] px-6 py-3.5 font-['Inter'] text-sm font-medium text-[#1a1d29] transition-colors hover:bg-[#e9ebee]"
            >
              <span className="lg:hidden">📍 </span>Use my location
            </button>
          </div>

          <p className="font-['Inter'] text-xs leading-[19.2px] text-[#666]">
            Your location is used only to check coverage. It is not stored or
            used for personalization.
          </p>
        </form>
      </ScrollReveal>
    </section>
  );
}
