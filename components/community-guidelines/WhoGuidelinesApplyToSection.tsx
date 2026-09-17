"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const roles = [
  "All roles",
  "Rider",
  "Driver",
  "Guest / delegated traveler",
  "Fleet / partner",
  "Business user",
];

export default function WhoGuidelinesApplyToSection() {
  const [selected, setSelected] = useState(roles[0]);

  return (
    <section className="w-full bg-white py-14 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-8 px-6">
        <div className="flex flex-col items-start gap-1">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Who This Applies To
          </span>
          <h2 className="pt-1 font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c]">
            Rules scoped to who you are on Zoiko
          </h2>
          <p className="pt-2.5 font-['Inter'] text-[16.5px] leading-[25.58px] text-[#5a5c6b]">
            Filter to see what&apos;s most relevant — Safety stays visible no
            matter which role you select, and no rule applies more broadly
            than its stated scope.
          </p>
        </div>

        <div className="flex flex-wrap items-start gap-3">
          {roles.map((role) => {
            const isActive = role === selected;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setSelected(role)}
                className={`rounded-full border px-[18px] py-2.5 font-['Inter'] text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-[#12131c] bg-[#12131c] text-white"
                    : "border-[#e4e2dc] bg-white text-[#12131c] hover:border-[#2457ff]"
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>

        <p className="font-['Inter'] text-[13px] italic leading-[20.15px] text-[#7b7d8a]">
          Filtering changes which approved rule records are shown — it never
          implies employment, operator status, or a persistent account where
          one doesn&apos;t exist.
        </p>
      </ScrollReveal>
    </section>
  );
}
