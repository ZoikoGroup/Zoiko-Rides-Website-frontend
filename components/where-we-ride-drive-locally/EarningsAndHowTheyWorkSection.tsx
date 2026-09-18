"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const EARNINGS_CARDS = [
  {
    icon: "/images/where-we-ride-drive-locally/Rectangle 21 (1).png",
    title: "How Earnings Work",
    description:
      "Your earnings are calculated based on the rides you complete. The driver app shows you estimated earnings for each ride before you accept it, so you always know what you're earning.",
  },
  {
    icon: "/images/where-we-ride-drive-locally/Rectangle 21 (2).png",
    title: "No Guaranteed Income",
    description:
      "Earnings depend on how many rides you complete and ride demand in your area. We don't guarantee a minimum hourly rate or specific income level.",
  },
  {
    icon: "/images/where-we-ride-drive-locally/Rectangle 21.png",
    title: "Flexible Schedule",
    description:
      "You control when you drive. Go online whenever you want, and take the rides you choose. Your online/offline status is completely in your hands.",
  },
];

export function EarningsAndHowTheyWorkSection() {
  return (
    <section className="bg-[#f8f9fa] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-['Space_Grotesk'] sm:text-4xl leading-[64px]">
              Earnings &amp; How They Work
            </h2>
            <p className="text-base text-stone-500 font-['Inter'] leading-6">
              Understanding how you earn as a Zoiko Rides driver.
            </p>
          </div>
        </ScrollReveal>

        {/* Outline Box Container */}
        <ScrollReveal delay={0.1}>
          <div className="mt-12 rounded-2xl bg-white p-8 sm:p-12 outline outline-2 outline-offset-[-2px] outline-indigo-600 shadow-sm flex flex-col gap-8">
            {/* 3 Columns */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {EARNINGS_CARDS.map((card) => (
                <div key={card.title} className="flex flex-col justify-start gap-4">
                  <div className="flex items-center gap-4">
                    <img src={card.icon} alt={card.title} className="size-11 object-contain" />
                    <h3 className="text-lg font-bold text-gray-900 font-['Space_Grotesk'] leading-7">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-6 text-stone-500 font-['Inter']">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Notice Divider */}
            <div className="pt-8 border-t border-zinc-300">
              <p className="text-sm leading-6 font-['Inter']">
                <span className="font-bold text-gray-900">Earnings details:</span>{" "}
                <span className="text-stone-500">
                  You&apos;ll see a detailed breakdown of all earnings, fees, and deductions in your driver app. Payouts are processed on a regular schedule. For detailed earnings information and FAQs, check the driver support section after onboarding.
                </span>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
