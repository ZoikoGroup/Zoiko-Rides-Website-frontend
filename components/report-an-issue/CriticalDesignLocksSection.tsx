"use client";

import { CircleCheck, Lock } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LOCKS = [
  "Strictly non-emergency — urgent safety always uses Rider/Driver Safety / SOS.",
  "Topic taxonomy stays small, plain-language and version-controlled.",
  "Authenticated, purpose-scoped trip selection with a minimum-data fallback.",
  "Support Case truth stays separate from Trip, Finance/Ledger and Safety Case truth.",
  "No invented phone/email, hours, response times, SLAs, refunds or guarantees.",
  "Structured reason/impact before free text; free text constrained and excluded from analytics.",
  "Attachments are conditional, with security, privacy, retention and accessibility controls.",
  "\"Received\" only after durable acceptance; submission is idempotent.",
];

export default function CriticalDesignLocksSection() {
  return (
    <section id="design-locks" className="w-full bg-white pb-20 pt-4">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col px-6 sm:px-10 lg:px-36">
        {/* Orange Container Box */}
        <div className="flex w-full flex-col gap-2 rounded-[20px] bg-orange-100 p-6 sm:p-8 lg:px-9 lg:py-8">
          <div className="flex flex-col items-start gap-1">
            <h3 className="font-['Space_Grotesk'] text-base font-bold leading-7 text-yellow-800">
              Critical design locks
            </h3>
            <p className="font-['Inter'] text-base font-normal leading-7 text-yellow-800">
              Non-negotiable constraints carried through every section above.
            </p>
          </div>

          {/* 8 Lock Items in a clean 2-column or 1-column list */}
          <div className="grid grid-cols-1 gap-2.5 pt-3.5 md:grid-cols-2">
            {LOCKS.map((lockText, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-[10px] bg-white px-4 py-3.5 shadow-2xs"
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center text-yellow-700">
                  <CircleCheck className="h-4 w-4 stroke-[2.2]" />
                </div>
                <p className="font-['Inter'] text-xs font-normal leading-5 text-yellow-900">
                  {lockText}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
