import React from "react";
import Link from "next/link";

export default function RouteDecisionTable() {
  const rows = [
    {
      question: "Immediate danger or severe safety threat?",
      action: "Emergency / SOS",
      href: "#emergency-flow",
    },
    {
      question: "Currently on a trip with a safety concern?",
      action: "Active-trip safety",
      href: "#active-trip-safety",
    },
    {
      question: "Incident already happened and no immediate danger remains?",
      action: "Report a safety incident",
      href: "#report-incident",
    },
    {
      question: "Injury, damage or insurance follow-up?",
      action: "Claims / Insurance",
      href: "#claims-restrictions",
    },
    {
      question: "Challenging a safety-related restriction or adverse action?",
      action: "Human Review / Appeal",
      href: "#claims-restrictions",
    },
  ];

  return (
    <section id="route-decision" className="bg-white w-full min-h-[600px] flex items-center justify-center px-6 lg:px-20 py-16 scroll-mt-20">
      <div className="max-w-6xl w-full flex flex-col items-start">
        {/* Section Header */}
        <div className="mb-10 text-left">
          <span className="text-[#6b7280] font-bold text-xs tracking-widest uppercase mb-3 block">
            WHICH ROUTE IS RIGHT?
          </span>
          <h2 className="text-[#111827] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            Answer one question, get the <br className="hidden sm:inline" />
            right path
          </h2>
        </div>

        {/* Table Container */}
        <div className="w-full overflow-x-auto">
          <div className="w-full min-w-[700px] border border-[#e5e7eb] rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#12131C] text-white">
                  <th className="py-5 px-8 font-semibold text-xs tracking-widest uppercase">
                    DECISION QUESTION
                  </th>
                  <th className="py-5 px-8 font-semibold text-xs tracking-widest uppercase">
                    ACTION
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#e5e7eb]">
                {rows.map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-5 px-8 text-[#111827] text-base font-normal">
                      {row.question}
                    </td>
                    <td className="py-5 px-8 text-base font-medium">
                      <Link
                        href={row.href}
                        className="text-[#2563eb] hover:underline font-medium inline-flex items-center gap-1 group"
                      >
                        <span>{row.action}</span>
                        <span className="transition-transform group-hover:translate-x-0.5">→</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
