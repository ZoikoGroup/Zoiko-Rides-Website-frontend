"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Calendar } from "lucide-react";

const ARCHIVE_UPDATES = [
  {
    id: "product-roadmap",
    image: "/images/newsroom/Background (1).png",
    title: "Phase 1 Product Roadmap Published",
    date: "March 1, 2024",
    status: "Published",
    description:
      "We've published our Phase 1 product roadmap, outlining the core features and systems we're building for the initial launch. This roadmap reflects our commitment to a governed, evidence-first approach.",
    linkText: "Read more →",
    href: "#",
  },
  {
    id: "security-privacy",
    image: "/images/newsroom/Background (2).png",
    title: "Security and Privacy Architecture Released",
    date: "February 20, 2024",
    status: "Published",
    description:
      "Our security and privacy architecture is now public. This document outlines our data handling practices, encryption standards, and the principles that govern user privacy across the Zoiko Rides platform.",
    linkText: "Read more →",
    href: "#",
  },
  {
    id: "federation-architecture",
    image: "/images/newsroom/Background (3).png",
    title: "Federation Architecture: Enabling Multi-Operator Coordination",
    date: "February 5, 2024",
    status: "Published",
    description:
      "We've published our federation architecture, explaining how Zoiko Rides enables multiple transportation operators to coordinate seamlessly while maintaining operational and legal independence.",
    linkText: "Read more →",
    href: "#",
  },
  {
    id: "controlled-availability",
    image: "/images/newsroom/Background (4).png",
    title: "Controlled Availability in Phase 1B",
    date: "January 18, 2024",
    status: "Published",
    description:
      "An update to our Phase 1 launch scope. We've clarified that initial availability is controlled and limited while we validate our platform, safety systems, and operational readiness.",
    linkText: "Read correction details →",
    href: "#",
  },
  {
    id: "team-organization",
    image: "/images/newsroom/Background (5).png",
    title: "Team and Organization Structure Published",
    date: "January 10, 2024",
    status: "Published",
    description:
      "We've published our organizational structure and primary leadership team. This outlines the key functions and authorities governing product, operations, legal, and safety across Zoiko Rides.",
    linkText: "Read more →",
    href: "#",
  },
  {
    id: "architecture-overview",
    image: "/images/newsroom/Background (6).png",
    title: "Architecture Overview: Building Governed Mobility",
    date: "December 28, 2023",
    status: "Published",
    description:
      "Our initial architecture overview explains the design principles behind Zoiko Rides: real-time coordination, federated supply, evidence-first controls, and explicit legal/commercial role separation.",
    linkText: "Read more →",
    href: "#",
  },
];

export function NewsroomArchiveSection() {
  return (
    <section className="w-full bg-stone-100 py-16 sm:py-20 border-b border-stone-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col items-start gap-10">
          {/* Section Heading */}
          <ScrollReveal>
            <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-[64px]">
              Updates Archive
            </h2>
          </ScrollReveal>

          {/* Archive Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {ARCHIVE_UPDATES.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                delay={idx * 0.05}
                className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                {/* Card Top Image */}
                <div className="relative w-full h-48 bg-stone-100 shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-zinc-900 text-lg font-semibold font-['Space_Grotesk'] leading-6">
                      {item.title}
                    </h3>

                    {/* Date and Badge */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs sm:text-sm font-normal font-['Inter'] leading-5">
                        <img src="/images/newsroom/image 46.png" className="size-4 " />
                        <span>{item.date}</span>
                      </div>
                      <span className="px-3 py-0.5 bg-blue-50 text-blue-600 rounded-md text-xs font-semibold font-['Inter'] outline outline-1 outline-offset-[-1px] outline-blue-200/60">
                        {item.status}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>

                  {/* Read More Link */}
                  <div className="pt-2">
                    <Link
                      href={item.href}
                      className="text-blue-600 text-sm font-semibold font-['Inter'] leading-6 hover:underline inline-flex items-center gap-1 group"
                    >
                      {item.linkText}
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
