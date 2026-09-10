"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, ShieldAlert, Accessibility, Clock, TriangleAlert, CirclePlus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PRIVACY_CARDS = [
  {
    icon: Clock,
    title: "Admin visibility",
    description:
      "Authorized admins get purpose-scoped operational visibility into organization travel — never unrestricted employee tracking.",
    isSafety: false,
  },
  {
    icon: TriangleAlert,
    title: "Safety, kept distinct",
    description:
      "Urgent safety handling stays a separate, safety-critical path — never folded into general business support.",
    isSafety: true,
  },
  {
    icon: CirclePlus,
    title: "Accessibility",
    description:
      "Assistance requirements can be matched where available, without promising specific vehicle inventory or coverage.",
    isSafety: false,
  },
];

export function PrivacyBoundariesSection() {
  return (
    <section className="relative overflow-hidden bg-[#070E1E] text-white py-20">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/business-overview/Gradient.png"
          alt="Privacy Boundaries"
          fill
          className="object-cover object-center "
        />
        <div className="absolute inset-0 " />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#60A5FA] font-heading uppercase">
              VISIBILITY, SAFETY &amp; SUPPORT
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading leading-10">
              Oversight with real privacy boundaries
            </h2>
          </div>

          {/* 3 Dark Glass Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIVACY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-[#0B1528]/80 backdrop-blur-sm rounded-2xl outline outline-1 outline-offset-[-1px] outline-blue-900/60 p-6 flex flex-col justify-between items-start gap-4 shadow-xl hover:outline-[#245DFF]/60 transition-all duration-200"
                >
                  <div className="flex flex-col items-start gap-3 w-full">
                    <div className="size-9 bg-blue-500/15 rounded-[10px] flex items-center justify-center text-[#60A5FA]">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-sm font-bold text-white font-heading leading-5">
                      {card.title}
                    </h3>

                    <p className="text-xs font-normal text-[#93C5FD] font-sans leading-5">
                      {card.description}
                    </p>
                  </div>

                  {card.isSafety && (
                    <div className="pt-1">
                      <Link
                        href="/safety"
                        className="text-xs font-semibold text-[#245DFF] font-heading hover:underline inline-flex items-center gap-1"
                      >
                        Safety →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
