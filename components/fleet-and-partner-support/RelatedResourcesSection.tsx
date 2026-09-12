"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const RESOURCES = [
  {
    title: "Fleet Operators",
    description: "Manage your fleet operations, vehicles and drivers",
    image: "/images/fleet-and-partner-support/Rectangle 6.png",
    href: "/fleet-operators",
  },
  {
    title: "Transport Partners",
    description: "Partner integration, routing and operations",
    image: "/images/fleet-and-partner-support/Rectangle 7.png",
    href: "/transport-partners",
  },
  {
    title: "Enquiries",
    description: "New partnership opportunities and conversations",
    image: "/images/fleet-and-partner-support/Rectangle 8.png",
    href: "/fleet-enquiries",
  },
  {
    title: "Requirements",
    description: "Partner requirements, policies and standards",
    image: "/images/fleet-and-partner-support/Rectangle 9.png",
    href: "/driver-requirements",
  },
];

export function RelatedResourcesSection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-10 sm:gap-12">
        {/* Header */}
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Related resources
          </h2>
        </ScrollReveal>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESOURCES.map((res, idx) => (
            <ScrollReveal key={res.title} delay={idx * 0.05} className="h-full">
              <Link
                href={res.href}
                className="h-full p-5 sm:p-6 bg-white rounded-3xl outline outline-2 outline-offset-[-2px] outline-stone-200 hover:outline-blue-600 hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-4 group"
              >
                {/* Thumbnail Image */}
                <div className="relative w-full aspect-[222/117] rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <Image
                    src={res.image}
                    alt={res.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between gap-3 pt-1">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-zinc-900 text-lg font-bold font-heading group-hover:text-blue-600 transition-colors">
                        {res.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 text-sm font-normal font-sans leading-relaxed">
                      {res.description}
                    </p>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
