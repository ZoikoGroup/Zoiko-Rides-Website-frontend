"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const regions = [
  { id: "global", label: "🌍 Global" },
  { id: "us", label: "🇺🇸 United States" },
  { id: "eu", label: "🇪🇺 Europe" },
  { id: "au", label: "🇦🇺 Australia" },
  { id: "apac", label: "🌏 Asia-Pacific" },
  { id: "latam", label: "🌎 Latin America" },
];

export default function MarketSelectorSection() {
  const [selectedRegion, setSelectedRegion] = useState("global");

  return (
    <div className="relative z-20 mx-auto -mt-14 w-full max-w-[1240px] px-6 sm:-mt-16 sm:px-10 lg:px-16">
      <ScrollReveal className="flex flex-col gap-5 rounded-2xl border-2 border-blue-600 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#0A1128] sm:text-2xl">
            Select your market or region
          </h2>
          <p className="font-sans text-sm text-slate-600 sm:text-base">
            Requirements vary by jurisdiction and local law. Select your market to see applicable criteria.
          </p>
        </div>

        {/* Region Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {regions.map((region) => {
            const isSelected = selectedRegion === region.id;
            return (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`rounded-lg px-5 py-3 font-sans text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "border border-slate-200 bg-white text-[#0A1128] hover:border-blue-400 hover:bg-slate-50"
                }`}
              >
                {region.label}
              </button>
            );
          })}
        </div>
      </ScrollReveal>
    </div>
  );
}
