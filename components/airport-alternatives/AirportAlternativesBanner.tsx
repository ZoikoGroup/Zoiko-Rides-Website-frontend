"use client";

import React from "react";
import { Info } from "lucide-react";

export function AirportAlternativesBanner() {
  return (
    <div className="w-full bg-zinc-900 border-l-4 border-[#2457FF] px-4 py-2.5 sm:px-6">
      <div className="mx-auto max-w-7xl flex items-center justify-center gap-2 text-center text-xs font-normal font-sans text-neutral-200 leading-normal">
        <Info className="w-3.5 h-3.5 shrink-0 text-[#2457FF] hidden sm:inline-block" />
        <p>
          Some ride options and scheduled pickups are temporarily limited in a few markets while local requirements are reviewed. Availability is shown before you confirm any trip.
        </p>
      </div>
    </div>
  );
}
