"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const supportCards = [
  {
    title: "Customer Support",
    description:
      "Can't find an answer? Our support team is available 24/7 to help with coverage questions.",
    linkLabel: "Contact support →",
    href: "/rider-support",
  },
  {
    title: "Privacy & Data",
    description:
      "Learn how we use location data and what information we collect about your rides.",
    linkLabel: "Privacy policy →",
    href: "/privacy-policy",
  },
  {
    title: "Terms of Service",
    description:
      "Review our full terms, including coverage eligibility and service limitations.",
    linkLabel: "Read terms →",
    href: "/terms-of-service",
  },
  {
    title: "Accessibility Services",
    description:
      "Information about our accessibility accommodations and how to request specific assistance.",
    linkLabel: "Accessibility info →",
    href: "/accessibility",
  },
];

export default function SupportTrustSection() {
  return (
    <section className="w-full bg-white py-14 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-8 px-6">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29]">
            Need help?
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Contact us for coverage questions, issues, or special requests.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6">
          {supportCards.map((card) => (
            <div
              key={card.title}
              className="flex w-full flex-col gap-3 rounded-xl border border-[#d1d3d8] bg-white p-6"
            >
              <h3 className="font-['Space_Grotesk'] text-base font-bold leading-[25.6px] text-[#1a1d29]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-sm leading-[22.4px] text-[#666]">
                {card.description}
              </p>
              <Link
                href={card.href}
                className="font-['Inter'] text-sm font-semibold leading-[22.4px] text-[#4a5fd9]"
              >
                {card.linkLabel}
              </Link>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
