"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const routingRows = [
  {
    situation: "Immediate threat or severe incident",
    goesTo: "Driver Safety / SOS",
    why: "Priority ingress, independent of general support.",
    isUrgent: true,
  },
  {
    situation: "Non-emergency trip or service problem",
    goesTo: "Report an issue",
    why: "Standard support handling.",
    isUrgent: false,
  },
  {
    situation: "Earnings or payout question",
    goesTo: "Driver financial resources",
    why: "Handled by the earnings team, not Safety.",
    isUrgent: false,
  },
  {
    situation: "Account access issue",
    goesTo: "Driver account support",
    why: "Standard account recovery flow.",
    isUrgent: false,
  },
  {
    situation: "Community concern",
    goesTo: "Community Guidelines / report path",
    why: "Kept distinct from Driver Safety.",
    isUrgent: false,
  },
];

export default function WhereToGoRoutingTableSection() {
  return (
    <section className="relative w-full bg-slate-50 py-20 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            Where To Go
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Not everything is a safety case
          </h2>
          <p className="font-sans text-base leading-relaxed text-gray-600">
            Urgency stays urgent — but ordinary problems get ordinary support, not a safety case.
          </p>
        </div>

        {/* Routing Table */}
        <div className="w-full overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          {/* Desktop Table View */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100/70">
                  <th className="py-4.5 px-6 font-sans text-xs font-bold uppercase tracking-wider text-gray-700">
                    Situation
                  </th>
                  <th className="py-4.5 px-6 font-sans text-xs font-bold uppercase tracking-wider text-gray-700">
                    Goes to
                  </th>
                  <th className="py-4.5 px-6 font-sans text-xs font-bold uppercase tracking-wider text-gray-700">
                    Why
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {routingRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="py-4.5 px-6 font-sans text-sm font-semibold text-zinc-900">
                      {row.situation}
                    </td>
                    <td className="py-4.5 px-6 font-sans text-sm">
                      {row.isUrgent ? (
                        <span className="font-bold text-orange-500">
                          {row.goesTo}
                        </span>
                      ) : (
                        <span className="font-medium text-zinc-800">
                          {row.goesTo}
                        </span>
                      )}
                    </td>
                    <td className="py-4.5 px-6 font-sans text-xs text-gray-600">
                      {row.why}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="divide-y divide-stone-200 md:hidden">
            {routingRows.map((row, idx) => (
              <div key={idx} className="space-y-2 p-5">
                <div className="font-sans text-xs font-bold uppercase tracking-wider text-gray-500">
                  Situation
                </div>
                <div className="font-sans text-sm font-semibold text-zinc-900">
                  {row.situation}
                </div>

                <div className="pt-1">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-gray-500">
                    Goes to:{" "}
                  </span>
                  {row.isUrgent ? (
                    <span className="font-sans text-sm font-bold text-orange-500">
                      {row.goesTo}
                    </span>
                  ) : (
                    <span className="font-sans text-sm font-medium text-zinc-800">
                      {row.goesTo}
                    </span>
                  )}
                </div>

                <div className="font-sans text-xs text-gray-600">
                  {row.why}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
