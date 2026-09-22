"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const privacyCards = [
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-500">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>
    ),
    title: "Minimum data collected",
    description: "Only what's needed to arrange the trip.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-500">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
    ),
    title: "Purpose-bound use",
    description: "Guest contact serves this trip — not marketing.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-500">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>
    ),
    title: "Tenant isolation",
    description: "Your organization's data stays separate from others.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-500">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </div>
    ),
    title: "Controlled admin visibility",
    description: "Not broad historical location access by default.",
  },
];

export default function PrivacyBoundariesSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            PRIVACY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Minimum data, purpose-bound
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {privacyCards.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            >
              {item.icon}

              <div className="flex flex-col gap-1">
                <h3 className="font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base">
                  {item.title}
                </h3>
                <p className="font-sans text-xs leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
