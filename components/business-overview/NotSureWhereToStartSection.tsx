"use client";

import { useState } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CATEGORIES = [
  { label: "Employee travel", href: "#book-team" },
  { label: "Guest travel", href: "#book-guest" },
  { label: "Scheduled travel", href: "#scheduled-travel" },
  { label: "Travel rules & costs", href: "#travel-controls" },
];

export function NotSureWhereToStartSection() {
  const [selectedCategory, setSelectedCategory] = useState("Employee travel");

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="px-6 sm:px-9 py-8 bg-[#F7F8F9] rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 shadow-xs">
            {/* Left Area */}
            <div className="flex flex-col justify-start items-start gap-3 max-w-3xl">
              <h2 className="text-2xl font-bold font-heading text-[#0B1528] leading-6">
                Not sure where to start?
              </h2>

              <p className="text-sm font-normal text-[#64748B] font-sans leading-5">
                What are you mainly trying to manage? Pick one to jump to the closest match in Solutions
                — this is a quick pointer, not an eligibility or account check.
              </p>

              {/* Filter Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.label;
                  return (
                    <a
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setSelectedCategory(cat.label)}
                      className="bg-white text-black shadow-xs outline outline-1 outline-offset-[-1px] outline-slate-100  px-3.5 py-2 rounded-[999px] text-xs font-semibold font-heading transition-all duration-150 cursor-pointer 
                        "
                    >
                      {cat.label}
                    </a>
                  );
                })}
              </div>

              {/* Disclaimer */}
              <div className="pt-1 flex items-center gap-2 text-xs text-[#94A3B8] font-sans">
                <Info className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                <span>
                  Doesn&apos;t determine organization eligibility, pricing or account configuration.
                </span>
              </div>
            </div>

            {/* Right Button */}
            <div className="shrink-0 w-full sm:w-auto">
              <Link
                href="/business-solutions"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading inline-flex justify-center items-center transition-colors shadow-xs"
              >
                Explore Solutions
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
