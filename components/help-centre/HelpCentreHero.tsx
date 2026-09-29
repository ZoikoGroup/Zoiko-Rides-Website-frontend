"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const chips = [
  { label: "Get help with a ride", href: "#trip-help" },
  { label: "Payment & pricing", href: "#quick-help" },
  { label: "Lost item", href: "/lost-item" },
  { label: "Account", href: "#account-help" },
  { label: "Accessibility", href: "/accessibility" },
];

export function HelpCentreHero() {
  const [query, setQuery] = useState("");

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0C1323] px-6 pt-20 pb-16 sm:px-12 lg:px-16 xl:px-36 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('/images/help-centre/Section - 02 HERO + SEARCH.png')",
      }}
    >
      <ScrollReveal className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-3.5">
        <div className="self-stretch inline-flex justify-center items-start">
          <p className="text-center text-xs font-semibold leading-5 tracking-tight text-[#FFB100] font-['Space_Grotesk']">
            HELP
          </p>
        </div>
        <div className="self-stretch flex flex-col justify-start items-center">
          <h1 className="text-center text-4xl font-bold leading-10 text-white font-['Space_Grotesk'] sm:text-5xl">
            How can we help?
          </h1>
        </div>
        <div className="w-full max-w-3xl flex flex-col justify-start items-center">
          <p className="text-center text-base font-normal leading-6 text-[#C7CADA] font-['Inter']">
            Search Help for a fast, source-backed answer — or browse topics
            below.
          </p>
        </div>

        <div className="w-full max-w-2xl flex flex-col items-center gap-5 pt-4">
          {/* Search pill */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative flex w-full items-center gap-3 rounded-[999px] bg-white py-2 pr-2 pl-6 shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.50)]"
          >
            <Search className="size-4 shrink-0 text-[#5A5C6B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help"
              suppressHydrationWarning
              className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-900 outline-none placeholder:text-[#5A5C6B] font-['Inter']"
            />
            <button
              type="submit"
              suppressHydrationWarning
              className="shrink-0 rounded-[999px] bg-blue-600 px-6 py-3 text-sm font-bold text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Search
            </button>
          </form>

          <div className="self-stretch pt-3 inline-flex justify-center text-[#8FB0FF] items-start gap-2.5">
            <Link href="#trip-help" className="flex items-center gap-1">
              <p>Get help with a trip</p>
              <ArrowRight className="mt-1"/>
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
