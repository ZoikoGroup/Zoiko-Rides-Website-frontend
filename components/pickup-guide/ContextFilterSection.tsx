"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ContextFilterSection() {
  const [airport, setAirport] = useState("");
  const [direction, setDirection] = useState("");
  const [terminal, setTerminal] = useState("");

  return (
    <section id="context-filter" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col gap-4">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
            CONTEXT
          </span>

          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              Tell us your airport and trip direction
            </h2>
            <p className="max-w-3xl font-sans text-base text-slate-600">
              Guidance is shown only for airports with approved, current guidance — never
              inferred from your location or flight data.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Airport Field */}
              <div className="flex flex-col gap-2">
                <label className="font-heading text-xs font-semibold text-slate-700">
                  Airport
                </label>
                <div className="relative">
                  <select
                    value={airport}
                    onChange={(e) => setAirport(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="">Select airport</option>
                    <option value="LHR">London Heathrow (LHR)</option>
                    <option value="LGW">London Gatwick (LGW)</option>
                    <option value="MAN">Manchester (MAN)</option>
                    <option value="BHX">Birmingham (BHX)</option>
                    <option value="EDI">Edinburgh (EDI)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {/* Direction Field */}
              <div className="flex flex-col gap-2">
                <label className="font-heading text-xs font-semibold text-slate-700">
                  Direction
                </label>
                <div className="relative">
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="">Arrival / Departure</option>
                    <option value="arrival">Arrival (Pickup)</option>
                    <option value="departure">Departure (Drop-off)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {/* Terminal Field */}
              <div className="flex flex-col gap-2">
                <label className="font-heading text-xs font-semibold text-slate-700">
                  Terminal (if known)
                </label>
                <div className="relative">
                  <select
                    value={terminal}
                    onChange={(e) => setTerminal(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="">Not sure</option>
                    <option value="T2">Terminal 2</option>
                    <option value="T3">Terminal 3</option>
                    <option value="T4">Terminal 4</option>
                    <option value="T5">Terminal 5</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {/* Check guidance Button */}
              <div>
                <Link
                  href="#pickup-point"
                  className="flex h-[46px] w-full items-center justify-center rounded-full bg-blue-600 px-6 font-sans text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Check guidance
                </Link>
              </div>
            </div>

            {/* Helper note */}
            <p className="mt-4 font-sans text-xs text-slate-500">
              Can&apos;t identify your exact terminal?{" "}
              <Link
                href="#pickup-point"
                className="font-heading font-semibold text-blue-600 hover:underline"
              >
                Use general airport guidance
              </Link>{" "}
              or refine once you&apos;re on-site.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
