"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const RESULTS = [
  {
    name: "Springfield Regional Airport",
    location: "Springfield, Illinois, US",
    code: "SPI",
  },
  {
    name: "Springfield–Branson National Airport",
    location: "Springfield, Missouri, US",
    code: "SGF",
  },
  {
    name: "Springfield Municipal",
    location: "Springfield, Oregon, US",
    code: "Not listed",
  },
];

export function FindAirportSection() {
  const [searchTerm, setSearchTerm] = useState("Springfield");

  const handleResultClick = () => {
    const el = document.getElementById("search-results");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="find-airport" className="bg-white px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-[70px] xl:px-[140px]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start gap-8 lg:items-center">
        <ScrollReveal className="flex items-end justify-between gap-6 lg:flex-col lg:items-center lg:gap-2 lg:text-center">
          <div className="flex w-[42%] shrink-0 flex-col gap-2 lg:w-auto lg:items-center">
            <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
              SEARCH
            </p>
            <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[40px]">
              Find your airport, precisely
              <span className="lg:hidden">.</span>
            </h2>
          </div>
          <p className="min-w-0 flex-1 text-sm font-sans leading-[1.6] text-[#4B5468] lg:max-w-[657px] lg:flex-none lg:text-[15px]">
            Results are matched against approved airport names, codes and
            geography — duplicate names are disambiguated by code and
            region.
          </p>
        </ScrollReveal>

        <div className="flex w-full flex-col items-start gap-8 lg:flex-row">
          <ScrollReveal className="w-full overflow-hidden rounded-2xl border border-[#E4E7EF] lg:max-w-[620px]">
            <div className="flex items-center gap-2.5 border-b border-[#E4E7EF] px-4 py-3.5">
              <span className="text-[15.5px] leading-none" aria-hidden>
                🔍
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by airport name, city or code..."
                className="w-full text-[15px] font-sans text-black placeholder:text-[#757575] focus:outline-none bg-transparent"
                aria-label="Search airports"
              />
            </div>

            {RESULTS.map((result, index) => (
              <div
                key={result.name}
                onClick={handleResultClick}
                className={`flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[#F8FAFC] ${
                  index < RESULTS.length - 1 ? "border-b border-[#E4E7EF]" : ""
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[14.5px] font-semibold font-sans text-[#0E1320] hover:text-[#2F5BFF]">
                    {result.name}
                  </span>
                  <span className="text-[12.5px] font-sans text-[#4B5468]">
                    {result.location}
                  </span>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-[6px] bg-[#EEF2FF] px-2.5 py-1 text-xs font-bold font-sans text-[#2F5BFF]">
                  {result.code}
                </span>
              </div>
            ))}
          </ScrollReveal>

          <ScrollReveal
            delay={0.1}
            className="relative hidden h-[307px] w-full overflow-hidden rounded-2xl lg:block lg:w-[508px]"
          >
            <Image
              src="/images/airports-served/search-airport.webp"
              alt="Rider checking airport pickup details on a phone"
              fill
              className="object-cover"
            />
          </ScrollReveal>
        </div>

        <p className="w-full max-w-[560px] text-xs font-sans leading-[1.6] text-[#4B5468]">
          Built with combobox/listbox keyboard semantics. Location access is
          never requested to run this search.
        </p>
      </div>
    </section>
  );
}
