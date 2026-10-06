"use client";

import React from "react";
import { Check, X, Info, Menu, Lock } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function WhatToHaveReadySection() {
  const readyItems = [
    "Your organization’s legal name and country of registration",
    "Where you operate and the services you offer",
    "Approximate fleet size and driver count",
    "How you dispatch today",
    "Contact details for the person applying",
  ];

  const wontAskItems = [
    "Licence or insurance policy numbers",
    "Driver names or vehicle plates",
    "Tax IDs or bank details",
    "API keys, passwords or credentials",
    "Document uploads",
  ];

  const goodToKnowItems = [
    "Your answers stay on this page until you submit. Refreshing or closing the page clears them.",
    "Compliance answers are self-declared. Evidence is requested later, if needed.",
    "Exact requirements depend on your market and operating model.",
  ];

  return (
    <section id="what-to-have-ready" className="bg-white py-16 sm:py-20 border-b border-zinc-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-zinc-900 leading-tight">
                What to have ready, and what we
                <br />
                won’t ask
              </h2>
              <p className="max-w-md text-base text-zinc-600 leading-relaxed">
              The form takes six short steps. We only ask for what we need to understand your operation.
            </p>
            </div>
            
          </div>
        </ScrollReveal>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Have this ready */}
          <ScrollReveal delay={0.05}>
            <div className="h-full rounded-2xl border border-zinc-200/80 bg-white p-7 sm:p-8 flex flex-col justify-start transition-all hover:border-zinc-300 hover:shadow-sm">
              <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#2457FF] mb-6">
                <Menu className="h-6 w-6 stroke-[2.5]" />
              </div>

              <h3 className="text-xl font-semibold font-heading text-zinc-900 mb-6">
                Have this ready
              </h3>

              <ul className="space-y-4">
                {readyItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-snug">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2457FF] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Card 2: We won't ask for */}
          <ScrollReveal delay={0.1}>
            <div className="h-full rounded-2xl border border-zinc-200/80 bg-white p-7 sm:p-8 flex flex-col justify-start transition-all hover:border-zinc-300 hover:shadow-sm">
              <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 mb-6">
                <Lock className="h-6 w-6 stroke-[2.5]" />
              </div>

              <h3 className="text-xl font-semibold font-heading text-zinc-900 mb-6">
                We won’t ask for
              </h3>

              <ul className="space-y-4">
                {wontAskItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-snug">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Card 3: Good to know */}
          <ScrollReveal delay={0.15}>
            <div className="h-full rounded-2xl bg-[#0B1527] p-7 sm:p-8 flex flex-col justify-start text-white shadow-lg">
              <div className="h-12 w-12 rounded-2xl bg-blue-900/40 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6">
                <Info className="h-6 w-6" />
              </div>

              <h3 className="text-xl font-semibold font-heading text-white mb-6">
                Good to know
              </h3>

              <ul className="space-y-5">
                {goodToKnowItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
