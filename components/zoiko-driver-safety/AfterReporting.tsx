import React from "react";

export default function AfterReporting() {
  const cards = [
    {
      title: "Received",
      description: "Confirmed only once we've actually received it.",
      note: "Not claimed: a fake instant receipt.",
    },
    {
      title: "Triage",
      description: "The safety process reviews urgency and context.",
      note: "Not claimed: automatic culpability.",
    },
    {
      title: "Active handling",
      description:
        "Critical cases can draw on live trip, location and comms context.",
      note: "Not shown: internal playbook detail.",
    },
    {
      title: "Evidence review",
      description:
        "Authorized timeline and evidence may be reviewed and preserved.",
      note: "Not all evidence is visible to you.",
    },
    {
      title: "Human decision",
      description: "Consequential decisions are always human-governed.",
      note: "Never autonomous permanent deactivation.",
    },
    {
      title: "Follow-up / closure",
      description: "Disposition and welfare follow-up may occur.",
      note: "No guaranteed timing.",
    },
  ];

  return (
    <div id="after-reporting" className="w-full bg-white py-16 px-4 md:px-8 flex justify-center font-sans scroll-mt-20">
      <div className="w-full max-w-6xl flex flex-col items-start">
        {/* Header Section */}
        <div className="mb-10 text-left">
          <span className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-3 block">
            WHAT HAPPENS NEXT
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900">
            After reporting
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-neutral-900">
                  {card.title}
                </h3>
                <p className="text-[13px] text-neutral-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-100">
                <p className="text-xs italic text-[#8A5E00] font-medium">
                  {card.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
