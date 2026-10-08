"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function NoMatchSection() {
  const handleSearchAgain = () => {
    const el = document.getElementById("find-airport");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const input = el.querySelector("input");
      if (input) input.focus();
    }
  };

  return (
    <section className="bg-white px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-20 xl:px-[140px]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-10">
        <ScrollReveal className="flex flex-col gap-3">
          <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
            NO MATCH
          </p>
          <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[40px]">
            When we can&apos;t confirm an airport.
          </h2>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="flex flex-col gap-6 rounded-2xl border border-[#E4E7EF] bg-[#F6F7FB] p-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex max-w-[520px] flex-col gap-3">
            <h3 className="text-[17px] font-bold font-heading text-[#0E1320]">
              We can&apos;t confirm this airport from the published
              directory.
            </h3>
            <p className="text-sm font-sans leading-[1.6] text-[#4B5468]">
              This isn&apos;t the same as &quot;not served&quot; — it means no
              current published record matched your search. Try a different
              spelling, the airport code, or the nearest major city.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0 lg:flex-row lg:items-center">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleSearchAgain}
                className="whitespace-nowrap rounded-full border border-[#0E1320] px-[22px] py-[11px] text-sm font-semibold font-heading text-[#0E1320] transition-colors hover:bg-[#0E1320] hover:text-white cursor-pointer"
              >
                Search again
              </button>
              <Link
                href="/airport-rides"
                className="whitespace-nowrap rounded-full border border-[#0E1320] px-[22px] py-[11px] text-sm font-semibold font-heading text-[#0E1320] transition-colors hover:bg-[#0E1320] hover:text-white lg:hidden text-center"
              >
                Airport rides
              </Link>
            </div>
            <Link
              href="/rider-support"
              className="w-full whitespace-nowrap rounded-full bg-[#2F5BFF] px-[22px] py-[11px] text-sm font-semibold font-heading text-white transition-colors hover:bg-[#2449d6] lg:w-auto text-center"
            >
              Rider support
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
