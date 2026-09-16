"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const safetyCases = [
  {
    title: "Safety emergency",
    description:
      "If you have a safety emergency or urgent safety concern, use the dedicated Safety/SOS button in the Driver app. This routes to specialized on-call support, not regular support.",
  },
  {
    title: "Your account is restricted",
    description:
      "Restrictions are placed when specific policy or safety concerns arise. Restrictions use human review and evidence; they're not automatic. You can see the basis and request review if eligible.",
  },
  {
    title: "You want to appeal a restriction",
    description:
      "If your account is restricted for certain reasons, you have the right to request human review or appeal. Check your Account section in the Driver app for your appeal options.",
  },
  {
    title: "Dispute with a trip or earning",
    description:
      "Trip details and earnings are based on sourced data. If you believe something is wrong, contact support to have it reviewed by the appropriate team. Appeals and adjustments follow governed processes.",
  },
  {
    title: "Privacy and data rights",
    description:
      "You have the right to request your data, know how it's used, and ask for deletion or restriction where legally applicable. Use the Privacy section in your account for these requests.",
  },
  {
    title: "Getting help",
    description:
      "For general questions, operational issues, or administrative help, use the Support channel. Safety emergencies and account restrictions have separate, faster paths. Support is here when you need it.",
  },
];

export default function SafetyAndRestrictionsSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[42px]">
            Safety, restrictions, review and appeal
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Your safety and fair treatment matter. Here&apos;s how we handle safety and disputes.
          </p>
        </div>

        {/* Inner Container */}
        <div className="flex flex-col gap-6 rounded-2xl bg-slate-50/80 p-6 sm:p-8 md:p-10 border border-slate-200/80">
          <h3 className="font-['Space_Grotesk'] text-xl font-bold text-blue-600 sm:text-2xl">
            What happens if something goes wrong?
          </h3>

          {/* 6 Cards Grid */}
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {safetyCases.map((item, index) => (
              <div
                key={index}
                className="flex flex-col justify-start rounded-xl border border-slate-200 border-l-[3px] border-l-blue-600 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <h4 className="font-['Space_Grotesk'] text-base font-semibold text-blue-600">
                  {item.title}
                </h4>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
