import React from "react";

export default function EvidencePrivacySection() {
  const cards = [
    {
      title: "Evidence context",
      description:
        "Trip, location, communications and decision snapshots may be linked where source-authorized — never assembled beyond that.",
    },
    {
      title: "Visibility",
      description:
        "You see only an authorized summary or detail — not everything on file.",
    },
    {
      title: "Legal hold",
      description:
        "Incident evidence may be protected from routine deletion when a legal hold applies.",
    },
    {
      title: "Corrections & currentness",
      description:
        "Additional information creates a traceable update — historical truth is never silently rewritten.",
    },
  ];

  return (
    <div id="evidence-privacy" className="w-full bg-[#F5F4F1] py-16 px-4 md:px-8 flex justify-center font-sans scroll-mt-20">
      <div className="w-full max-w-6xl flex flex-col items-start">
        {/* Header Section */}
        <div className="mb-10 text-left">
          <span className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-3 block">
            PURPOSE-BOUND, NOT SURVEILLANCE
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-[38px] font-bold tracking-tight text-neutral-900">
            Evidence & privacy
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-2">
                <h3 className="text-base font-bold text-neutral-900">
                  {card.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
