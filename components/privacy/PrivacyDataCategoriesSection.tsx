"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CATEGORIES = [
  {
    title: "Identity & contact",
    description: "Name, phone number, email, and similar account-identifying details.",
    highlight: false,
  },
  {
    title: "Account & profile",
    description: "Login and preference data tied to your Zoiko Rides account.",
    highlight: false,
  },
  {
    title: "Ride & mobility",
    description: "Trip requests, pickup/drop-off details, and ride history.",
    highlight: false,
  },
  {
    title: "Driver & verification",
    description: "Where applicable, information used to verify eligibility to drive.",
    highlight: false,
  },
  {
    title: "Accessibility & assistance",
    description: "Only where you choose to share it, to support your ride.",
    highlight: true,
    tag: "Handled with extra care",
  },
  {
    title: "Safety & support",
    description: "Information relevant to a safety report or support request.",
    highlight: true,
    tag: "Handled with extra care",
  },
  {
    title: "Payment & financial",
    description: "Masked payment details and transaction records — never full card numbers.",
    highlight: false,
  },
  {
    title: "Device & technical",
    description: "App and device information needed to operate the service.",
    highlight: false,
  },
  {
    title: "Business / organization",
    description: "Where relevant, details tied to a business or fleet account.",
    highlight: false,
  },
];

export function PrivacyDataCategoriesSection() {
  return (
    <section id="data-categories" className="bg-[#f8f7f5] border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Data we handle
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Categories of personal data
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-500 font-['Inter'] leading-relaxed">
              Shown by category, not as a single undifferentiated list — some categories get extra care.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <ScrollReveal key={cat.title} delay={idx * 0.03}>
              <div
                className={`h-full p-6 rounded-2xl flex flex-col justify-start transition-all ${
                  cat.highlight
                    ? "bg-[#FEFDFB] border border-amber-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
                    : "bg-white border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:border-stone-300"
                }`}
              >
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 font-['Space_Grotesk']">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed mt-2.5">
                  {cat.description}
                </p>
                {cat.highlight && (
                  <div className="mt-4 text-xs font-semibold text-amber-700 font-['Inter']">
                    {cat.tag}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
