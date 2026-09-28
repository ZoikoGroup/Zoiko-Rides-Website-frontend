import React from "react";
import { Clock, Check, AlertCircle } from "lucide-react";

export default function HelpOrchestratesSection() {
  const cards = [
    {
      title: "Starting",
      description: "Your request is being sent — not yet accepted.",
      icon: <Clock className="w-5 h-5 text-amber-400" />,
      iconBg: "bg-amber-500/10",
    },
    {
      title: "Accepted",
      description: "Confirmed only after the support system accepts it.",
      icon: <Check className="w-5 h-5 text-emerald-400" />,
      iconBg: "bg-emerald-500/10",
    },
    {
      title: "Failed",
      description: "We'll say so plainly, with a retry option.",
      icon: <Clock className="w-5 h-5 text-slate-400" />,
      iconBg: "bg-slate-500/10",
    },
    {
      title: "Degraded",
      description: "Support is slower than usual — still reachable.",
      icon: <Clock className="w-5 h-5 text-slate-400" />,
      iconBg: "bg-slate-500/10",
    },
  ];

  return (
    <div className="w-full bg-[#0C1323] text-slate-100 p-8 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="space-y-2">
          <span className="text-slate-400 font-['Space_Grotesk'] text-xs font-semibold tracking-widest uppercase">
            REPORT AN ISSUE
          </span>
          <h1 className="text-3xl md:text-4xl font-['Space_Grotesk'] font-bold tracking-tight text-white leading-tight">
            Help orchestrates — it doesn&apos;t decide
          </h1>
          <p className="text-slate-400 text-sm md:text-base pt-1">
            When you report an issue, here&apos;s the honest range of what you
            might see.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#1B1D2B] border border-[#2A2C3A] rounded-xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div
                  className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center`}
                >
                  {card.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Box */}
        <div className="flex items-center gap-2.5 text-xs md:text-sm text-slate-400 pt-2">
          <AlertCircle className="w-4 h-4 text-slate-500 flex-shrink-0" />
          <p>
            We never show &quot;submitted&quot; before the support system
            actually accepts it — and retrying never creates a duplicate
            case.
          </p>
        </div>
      </div>
    </div>
  );
}
