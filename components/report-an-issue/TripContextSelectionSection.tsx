"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function TripContextSelectionSection() {
  const handleUseTrip = () => {
    const detailsSection = document.getElementById("topic-details");
    if (detailsSection) {
      detailsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-start gap-2.5">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
            SO YOU DON&apos;T HAVE TO RETYPE IT
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            We&apos;ll bring the right trip with you
          </h2>
          <p className="font-['Inter'] text-base font-normal leading-relaxed text-zinc-600">
            Signed-in users pick the affected trip instead of typing IDs — only purpose relevant, authorized context is shown.
          </p>
        </div>

        {/* 2 Column Content */}
        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:items-stretch lg:gap-12">
          {/* Left: Illustration Image */}
          <div className="relative h-80 w-full flex-1 overflow-hidden rounded-[20px] shadow-xl sm:h-96 lg:h-auto">
            <Image
              src="/images/report-an-issue/Recent ride context.png"
              alt="Recent ride context illustration"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </div>

          {/* Right: Selected Trip Dark Card */}
          <div className="flex w-full max-w-[540px] flex-1 flex-col justify-between gap-6 rounded-[20px] bg-gray-900 p-6 text-white shadow-xl sm:p-7">
            {/* Top Row: Tag & Date */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase text-gray-400">
                SELECT AFFECTED TRIP
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 font-['Inter'] text-xs font-bold text-blue-600">
                Yesterday, 6:42 PM
              </span>
            </div>

            {/* Route & Ref */}
            <div className="flex flex-col gap-1">
              <h3 className="font-mono text-base font-normal text-white sm:text-lg">
                Riverside Mall → Downtown Transit Center
              </h3>
              <p className="font-['Inter'] text-xs font-normal text-gray-400">
                Booking ref #ZK-88214 · Standard
              </p>
            </div>

            {/* Structured Trip Details Table */}
            <div className="flex flex-col gap-2.5 border-t border-gray-800 pt-4">
              <div className="flex items-center justify-between font-['Inter'] text-xs">
                <span className="text-gray-400">Driver &amp; vehicle</span>
                <span className="font-semibold text-white">J. — Silver sedan</span>
              </div>
              <div className="flex items-center justify-between font-['Inter'] text-xs">
                <span className="text-gray-400">Fare</span>
                <span className="font-semibold text-white">$14.20</span>
              </div>
              <div className="flex items-center justify-between font-['Inter'] text-xs">
                <span className="text-gray-400">Receipt</span>
                <span className="font-semibold text-white">Available</span>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleUseTrip}
                className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-bold text-white shadow-md shadow-blue-600/30 transition-all hover:bg-blue-500 active:scale-98 cursor-pointer"
              >
                Use this trip
              </button>
            </div>
          </div>
        </div>

        {/* Fallback Notice Box */}
        <div className="mx-auto w-full max-w-[760px] rounded-[10px] border border-stone-200 bg-white p-4 text-center shadow-2xs">
          <p className="font-['Inter'] text-xs font-normal leading-5 text-zinc-600">
            Can&apos;t find the trip, or reporting without an account? An approved minimum-data fallback lets you continue with just what&apos;s needed to route the report — never raw internal IDs or unrelated trip history.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
