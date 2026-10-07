"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FinalCtaSection() {
  const handleSearchAirport = () => {
    const el = document.getElementById("find-airport");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const input = el.querySelector("input");
      if (input) input.focus();
    }
  };

  return (
    <section className="bg-white py-14 sm:py-16 lg:px-20 xl:px-[140px]">
      <ScrollReveal className="mx-auto flex max-w-[1010px] flex-col items-center gap-3 rounded-[24px] bg-[#0B1220] px-6 py-10 text-center sm:px-14 sm:py-[60px]">
        <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-white sm:text-3xl lg:text-[30px]">
          Ready to check your airport?
        </h2>
        <p className="text-sm font-sans text-[#B7BFD4] sm:text-base lg:text-[15.5px]">
          Search the published directory to see current service and scope.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleSearchAirport}
            className="whitespace-nowrap rounded-full bg-[#2F5BFF] px-[22px] py-[11px] text-sm font-semibold font-heading text-white transition-colors hover:bg-[#2449d6] cursor-pointer"
          >
            Search an airport
          </button>
          <Link
            href="/airport-rides"
            className="whitespace-nowrap rounded-full border border-[rgba(255,255,255,0.4)] px-[22px] py-[11px] text-sm font-semibold font-heading text-white transition-colors hover:bg-white/10 inline-flex items-center justify-center"
          >
            Airport rides
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
