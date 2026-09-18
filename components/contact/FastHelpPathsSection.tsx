"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FastPathCard {
  title: string;
  description: string;
  linkText: string;
  href: string;
  icon: string;
}

const fastPaths: FastPathCard[] = [
  {
    title: "Help centre",
    description: "Browse guides and answers across every topic.",
    linkText: "Browse help →",
    href: "/ride-help",
    icon: "/images/contact/SVG.svg",
  },
  {
    title: "Rider support",
    description: "Questions about a ride, driver, or your account.",
    linkText: "Rider support →",
    href: "/rider-support",
    icon: "/images/contact/SVG (1).svg",
  },
  {
    title: "Driver support",
    description: "Earnings, payouts, and vehicle-related help.",
    linkText: "Driver support →",
    href: "/driver-resources-account",
    icon: "/images/contact/SVG (2).svg",
  },
  {
    title: "Lost item",
    description: "Left something in a ride? Start a lost item request.",
    linkText: "Report lost item →",
    href: "/lost-item",
    icon: "/images/contact/SVG (3).svg",
  },
  {
    title: "Payments",
    description: "Charges, receipts, refunds, and payment methods.",
    linkText: "Payments help →",
    href: "/earnings-and-payments",
    icon: "/images/contact/SVG (4).svg",
  },
];

export default function FastHelpPathsSection() {
  return (
    <section id="fast-paths" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-start gap-4">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Start here
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
              These usually get you an answer faster
            </h2>
            <p className="font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
              Each path goes straight to its own workflow — you won&apos;t need to explain your issue twice.
            </p>
          </div>
        </div>

        {/* 5 Fast Paths Grid */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {fastPaths.map((path, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex flex-col items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                  <div className="relative h-5 w-5">
                    <Image
                      src={path.icon}
                      alt={path.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                <h3 className="font-['Space_Grotesk'] text-base font-bold text-zinc-900">
                  {path.title}
                </h3>

                <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-600">
                  {path.description}
                </p>
              </div>

              <div className="mt-5 pt-1">
                <Link
                  href={path.href}
                  className="font-['Inter'] text-xs font-semibold text-blue-800 transition-colors hover:text-blue-600"
                >
                  {path.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
