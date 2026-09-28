"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const relatedCards = [
  {
    image: "/images/business-airport-travel/Business overview.png",
    title: "Business overview",
    description: "How Zoiko Rides for Business works end to end.",
    link: "/business-overview",
  },
  {
    image: "/images/business-airport-travel/Employee travel.png",
    title: "Employee travel",
    description: "Everyday rides for your team, on policy.",
    link: "/business-employee-travel",
  },
  {
    image: "/images/business-airport-travel/Guest travel.png",
    title: "Guest travel",
    description: "Arrange rides for clients and candidates.",
    link: "/business-guest-travel",
  },
  {
    image: "/images/business-airport-travel/Support.png",
    title: "Support",
    description: "General help with bookings and your account.",
    link: "/business-support",
  },
];

export default function ContinueFromHereSection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-600">
            RELATED
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Continue from here
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedCards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-slate-500">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    href={card.link}
                    className="inline-flex items-center justify-center rounded-full border border-gray-900 px-4 py-1.5 font-['Space_Grotesk'] text-xs font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-900 hover:text-white"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
