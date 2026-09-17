"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CreditCard } from "lucide-react";

export function CookiesTechnologyRegistrySection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [controlState, setControlState] = useState("all");

  return (
    <section id="registry" className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Technology registry
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Current cookies &amp; similar technologies
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Searchable on desktop, stacked records on mobile. Every row here is sourced from the approved technology registry — nothing is estimated.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter / Search Bar */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[240px]">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search technologies…"
                className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-600 focus:outline-none font-['Inter']"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-zinc-600 focus:border-blue-600 focus:outline-none font-['Inter'] cursor-pointer"
            >
              <option value="all">All categories</option>
              <option value="essential">Essential</option>
              <option value="analytics">Analytics</option>
              <option value="functional">Functional</option>
            </select>
            <select
              value={controlState}
              onChange={(e) => setControlState(e.target.value)}
              className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-zinc-600 focus:border-blue-600 focus:outline-none font-['Inter'] cursor-pointer"
            >
              <option value="all">All control states</option>
              <option value="required">Always active</option>
              <option value="optional">Configurable</option>
            </select>
          </div>
        </ScrollReveal>

        {/* Registry Table / Empty State */}
        <ScrollReveal delay={0.15}>
          <div className="mt-6 rounded-2xl border border-stone-200 bg-neutral-50/30 overflow-hidden shadow-sm">
            {/* Table Header (hidden on mobile, visible on md+) */}
            <div className="hidden md:grid grid-cols-6 gap-4 bg-stone-100 px-6 py-3.5 border-b border-stone-200 text-xs font-bold text-gray-500 uppercase tracking-tight font-['Inter']">
              <div>Technology</div>
              <div>Category</div>
              <div>Provider</div>
              <div>Storage scope</div>
              <div>Duration</div>
              <div>Control</div>
            </div>

            {/* Empty State Banner */}
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="size-12 rounded-xl bg-stone-100 flex items-center justify-center text-gray-500 mb-3">
                <CreditCard className="size-6" />
                  
              </div>
              <h3 className="text-base font-bold text-zinc-900 font-['Inter']">
                Registry not yet published for public view
              </h3>
              <p className="mt-2 max-w-md text-xs text-gray-500 font-['Inter'] leading-5">
                Real cookie names, providers, durations, and categories are never invented here — this list populates directly from the approved CookieTechnologyRegistry once it&apos;s live for this scope.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
