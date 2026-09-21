"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LEARN_MORE_CARDS = [
  {
    title: "About Zoiko Rides",
    description:
      "Understand our mission, product vision, and the problem we're solving in mobility.",
    href: "/about-us",
  },
  {
    title: "Careers",
    description:
      "Explore opportunities to work on the technology and operations behind Zoiko Rides.",
    href: "/careers",
  },
  {
    title: "Contact",
    description:
      "Have questions? Get in touch with our team for media inquiries and other questions.",
    href: "/contact",
  },
];

export function NewsroomLearnMoreSection() {
  return (
    <section className="w-full bg-stone-100 py-16 sm:py-20 border-b border-stone-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col items-start gap-10">
          {/* Section Heading */}
          <ScrollReveal>
            <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-[64px]">
              Learn more about Zoiko Rides
            </h2>
          </ScrollReveal>

          {/* 3 Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {LEARN_MORE_CARDS.map((card, idx) => (
              <ScrollReveal
                key={card.title}
                delay={idx * 0.06}
                className="w-full"
              >
                <Link
                  href={card.href}
                  className="block p-8 bg-white rounded-2xl border-l-8 border-r border-t border-b border-zinc-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group h-full"
                >
                  <div className="flex flex-col justify-start items-start gap-3">
                    <h3 className="text-zinc-900 text-lg font-semibold font-['Space_Grotesk'] leading-7 group-hover:text-blue-600 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base font-normal font-['Inter'] leading-6">
                      {card.description}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
