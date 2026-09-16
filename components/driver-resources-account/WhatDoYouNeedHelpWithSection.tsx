"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface HelpCard {
  title: string;
  description: string;
  image: string;
  href: string;
}

const helpCards: HelpCard[] = [
  {
    title: "Access my account",
    description: "View personal account information",
    image: "/images/driver-resources-account/Rectangle 17.png",
    href: "#how-fits-together",
  },
  {
    title: "Update profile details",
    description: "Change contact information",
    image: "/images/driver-resources-account/Rectangle 17 (1).png",
    href: "#profile-and-contact",
  },
  {
    title: "Verify my identity",
    description: "Understand verification steps",
    image: "/images/driver-resources-account/Rectangle 17 (2).png",
    href: "#identity-verification",
  },
  {
    title: "Review requirements",
    description: "Understand what's needed to drive",
    image: "/images/driver-resources-account/Rectangle 17 (3).png",
    href: "#licence-and-compliance",
  },
  {
    title: "Understand readiness",
    description: "Why you might not be ready yet",
    image: "/images/driver-resources-account/Rectangle 17 (4).png",
    href: "#vehicle-and-readiness",
  },
  {
    title: "Account restrictions",
    description: "Understand review and appeal",
    image: "/images/driver-resources-account/Rectangle 17 (5).png",
    href: "#restrictions-and-adverse-actions",
  },
  {
    title: "Privacy and data rights",
    description: "Control your personal information",
    image: "/images/driver-resources-account/Rectangle 17 (6).png",
    href: "#privacy-and-consent",
  },
  {
    title: "Safety emergency",
    description: "Get help immediately",
    image: "/images/driver-resources-account/Rectangle 17 (7).png",
    href: "/safety/driver-safety",
  },
];

export default function WhatDoYouNeedHelpWithSection() {
  return (
    <section className="w-full bg-[#f8fafc] py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            What do you need help with?
          </h2>
          <p className="max-w-[680px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            Choose what matters to you right now. We&apos;ll show you where to go.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {helpCards.map((card, idx) => (
            <Link
              key={idx}
              href={card.href}
              className="group flex flex-col items-center rounded-2xl border-2 border-blue-600/20 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-600 hover:shadow-md"
            >
              {/* Image Preview Container */}
              <div className="relative mb-3 h-32 w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Title */}
              <h3 className="text-center font-['Space_Grotesk'] text-xl font-bold text-[#2457FF] transition-colors group-hover:text-blue-700">
                {card.title}
              </h3>

              {/* Card Subtitle */}
              <p className="mt-1 text-center font-sans text-sm text-slate-500">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
