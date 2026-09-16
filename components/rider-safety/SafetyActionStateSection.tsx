"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface StateItem {
  title: string;
  description: string;
  dotColor: string;
}

const states: StateItem[] = [
  {
    title: "Available",
    description: "Ready to activate.",
    dotColor: "bg-gray-400",
  },
  {
    title: "Activated / Sending",
    description: "Request is being sent — not yet confirmed.",
    dotColor: "bg-yellow-600",
  },
  {
    title: "Acknowledged",
    description: "Server has confirmed receipt.",
    dotColor: "bg-blue-600",
  },
  {
    title: "Escalating",
    description: "Moving to the appropriate response path.",
    dotColor: "bg-orange-500",
  },
  {
    title: "Degraded",
    description: "Limited — approved fallback instructions apply.",
    dotColor: "bg-red-600",
  },
  {
    title: "Closed / Follow-up",
    description: "Resolved, with follow-up where applicable.",
    dotColor: "bg-emerald-600",
  },
];

export default function SafetyActionStateSection() {
  return (
    <section id="states" className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
            HONEST STATE, NOT FALSE REASSURANCE
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-[40px]">
            What each safety-action state actually means
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal leading-relaxed text-slate-600">
            We never say &quot;help is coming&quot; before a durable server acknowledgment supports it.
          </p>
        </div>

        {/* 6 State Cards Grid */}
        <div className="grid w-full max-w-[1020px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {states.map((st, idx) => (
            <div
              key={idx}
              className="flex min-h-[110px] flex-col justify-start rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${st.dotColor}`} />
                <h3 className="font-sans text-xs sm:text-sm font-bold text-gray-900">
                  {st.title}
                </h3>
              </div>
              <p className="mt-2 pl-4.5 font-sans text-xs text-slate-600 leading-relaxed">
                {st.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fallback Protocol Note */}
        <div className="flex max-w-[1020px] items-start gap-2.5 pt-2">
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-xs bg-orange-500" />
          <p className="font-sans text-xs text-slate-600 leading-relaxed">
            The safety action operates independently of marketing, analytics and general-support outages. If the live route can&apos;t be confirmed, only approved fallback instructions are shown — never a faked connection.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
