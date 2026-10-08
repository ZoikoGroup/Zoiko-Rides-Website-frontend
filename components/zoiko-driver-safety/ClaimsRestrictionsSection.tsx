import React from "react";
import Link from "next/link";
import { Clock, HelpCircle, ArrowRight } from "lucide-react";

export default function ClaimsRestrictionsSection() {
  const cards = [
    {
      title: "Claims / insurance",
      description:
        "Injury, damage or insurance follow-up routes to a separate claims domain — no coverage determination or claim-acceptance guarantee happens here.",
    },
    {
      title: "Account restrictions",
      description:
        "Applicable adverse actions may have human review — never a guaranteed reinstatement.",
    },
    {
      title: "Trust & identity review",
      description:
        "A failed identity or device signal can trigger review — never guilt, disclosed thresholds or vendor internals.",
    },
  ];

  return (
    <div id="claims-restrictions" className="w-full bg-[#0C1323] text-slate-100 p-8 md:p-12 lg:p-16 font-sans scroll-mt-20">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-slate-400 text-xs font-semibold tracking-widest uppercase">
              SEPARATE DOMAINS, CLEARLY LINKED
            </span>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Claims, restrictions & human <br className="hidden sm:inline" />
              review
            </h1>
          </div>

          <Link
            href="/driver-support"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors w-fit"
          >
            <span>Contact Driver Support</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#1B1D2BE0] border border-[#2A2C3A] rounded-xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">
                  {card.title}
                </h3>
                <p className="text-sm text-[#8B8FA3] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Box */}
        <div className="bg-[#FFFFFF0D] border border-slate-800/80 rounded-xl p-5 flex items-start gap-3 text-sm text-[#C7CADA] leading-relaxed">
          <div className="mt-0.5 text-[#8FB0FF]">
            <Clock className="w-5 h-5 shrink-0" />
          </div>
          <p>
            A safety incident is not automatically an insurance claim. Claims
            may reference the same trip or incident evidence, but live in a
            separate case domain. For dedicated assistance, you can also reach{" "}
            <Link href="/driver-support" className="text-blue-400 underline hover:text-blue-300">
              Driver Support
            </Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
