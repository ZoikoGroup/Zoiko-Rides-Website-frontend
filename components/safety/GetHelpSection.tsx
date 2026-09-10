"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const HELP_CARDS = [
  {
    title: "Emergency",
    description:
      "For immediate danger, contact emergency services. Zoiko will assist in providing information to responders.",
    cta: "Call 911 or Emergency Services \u2192",
    href: "tel:911",
    image: "/images/safety/Background.png",
  },
  {
    title: "In-Trip Support",
    description:
      "Message or call our support team directly from the app during your ride for immediate assistance.",
    cta: "Get In-Trip Help \u2192",
    href: "/contact",
    image: "/images/safety/Background (1).png",
  },
  {
    title: "Safety Report",
    description:
      "Report any safety concerns or incidents after your ride. Our team reviews all reports thoroughly.",
    cta: "File Safety Report \u2192",
    href: "/contact",
    image: "/images/safety/Background (2).png",
  },
  {
    title: "Questions & Support",
    description:
      "Have questions about safety features? Our support team is here to help with any concerns.",
    cta: "Contact Support \u2192",
    href: "/contact",
    image: "/images/safety/Background (3).png",
  },
];

export function GetHelpSection() {
  return (
    <section id="get-help" className="bg-[#0B1528] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-white sm:text-4xl font-sans">
            Get help when you need it
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HELP_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-500/20 bg-blue-950/30 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md">
                <div>
                  <div className="overflow-hidden rounded-xl bg-blue-900/30">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={214}
                      height={118}
                      className="h-28 w-full rounded-xl object-cover"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white font-sans">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/80 font-sans">
                    {card.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={card.href}
                    className="text-xs font-semibold text-blue-300 hover:text-blue-200 hover:underline font-sans"
                  >
                    {card.cta}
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
