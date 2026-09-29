"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SAFETY_CARDS = [
  {
    icon: "/images/where-we-ride-drive-locally/image 28.png",
    title: "24/7 Driver Support",
    description:
      "Our support team is available around the clock to help with questions, technical issues",
    linkText: "Contact support →",
    href: "/contact",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 29.png",
    title: "Safety Features",
    description:
      "Built-in safety features including ride authentication, emergency assistance buttons, and ride history tracking.",
    linkText: "Learn more →",
    href: "/driver-safety",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 30.png",
    title: "Fair Accountability",
    description:
      "Transparent policies with a human review process for disputes or concerns. We believe in fair treatment for all drivers.",
    linkText: "Review policies →",
    href: "/safety",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 31.png",
    title: "Accessibility Commitment",
    description:
      "We're committed to providing accessible app features and accommodations for drivers with disabilities.",
    linkText: "Accessibility info →",
    href: "/accessibility",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 32.png",
    title: "Community Standards",
    description:
      "Rating and feedback systems that keep our community safe and trustworthy for everyone.",
    linkText: "Community guidelines →",
    href: "/community-guidelines",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 33.png",
    title: "Driver Privacy",
    description:
      "Your personal data is protected with strong security and privacy controls. We don't sell your information.",
    linkText: "Privacy policy →",
    href: "/privacy-policy",
  },
];

export function SafetySupportFairProcessSection() {
  return (
    <section className="bg-[#0B132B] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-white font-['Space_Grotesk'] sm:text-4xl leading-[64px]">
              Safety, Support &amp; Fair Process
            </h2>
            <p className="text-base text-stone-300 font-['Inter'] leading-6">
              How we support our drivers and maintain a safe community.
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAFETY_CARDS.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-white/[0.08] p-8 outline outline-1 outline-white/10 backdrop-blur-sm hover:outline-indigo-500 transition-all shadow-sm">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-blue-600/10">
                      <img src={item.icon} alt={item.title} className="size-7 object-contain" />
                    </div>
                    <h3 className="text-base font-bold text-white font-['Space_Grotesk'] leading-6">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-stone-300 font-['Inter']">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors font-['Inter']"
                  >
                    {item.linkText}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
