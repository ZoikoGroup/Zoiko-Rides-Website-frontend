"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const relatedLinks = [
  {
    title: "Rider safety",
    description: "Rider-focused guidance, active-trip help and trip context.",
    cta: "Open Rider safety →",
    href: "/rider-safety",
  },
  {
    title: "Driver safety",
    description: "Driver-focused guidance and human safety operations.",
    cta: "Open Driver safety →",
    href: "/driver-safety",
  },
  {
    title: "Community guidelines",
    description: "Approved behavior and conduct expectations.",
    cta: "Open Community guidelines →",
    href: "/safety/community-guidelines",
  },
  {
    title: "Report an issue",
    description: "Non-emergency lost item, fare, service or other issue.",
    cta: "Open Report an issue →",
    href: "/ride-help",
  },
];

export default function RelatedSafetyAccessibilitySection() {
  return (
    <section className="w-full bg-[#f5f4f1] py-16 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-3 px-6">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
          Continue To A Specific Destination
        </span>
        <h2 className="max-w-[560px] font-['Space_Grotesk'] text-[32px] font-bold leading-[1.1] tracking-[-0.38px] text-[#12131c]">
          Related safety &amp; accessibility
        </h2>

        <div className="grid w-full grid-cols-1 gap-3 pt-3 sm:grid-cols-2">
          {relatedLinks.map((link) => (
            <div
              key={link.title}
              className="flex flex-col items-start gap-2 rounded-[14px] border border-[#e4e2db] bg-white px-5 py-5"
            >
              <h3 className="font-['Inter'] text-sm font-bold leading-[22.4px] text-[#12131c]">
                {link.title}
              </h3>
              <p className="font-['Inter'] text-xs leading-[19.2px] text-[#4b4e57]">
                {link.description}
              </p>
              <Link
                href={link.href}
                className="pt-1.5 font-['Inter'] text-xs font-bold leading-[19.2px] text-[#2457ff]"
              >
                {link.cta}
              </Link>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
