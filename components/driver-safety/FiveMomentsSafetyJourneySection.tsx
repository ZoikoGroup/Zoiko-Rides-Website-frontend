"use client";

import { ShieldCheck, MapPin, Car, FileText } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface MomentCard {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const moments: MomentCard[] = [
  {
    title: "Before going online",
    description: "Identity, vehicle and policy state determine readiness.",
    icon: ShieldCheck,
  },
  {
    title: "Pickup",
    description: "Navigation, arrival state and approved rider context.",
    icon: MapPin,
  },
  {
    title: "During the trip",
    description: "Live trip state stays canonical; safety controls stay reachable.",
    icon: Car,
  },
  {
    title: "Signal, evidence & review",
    description: "Signals inform triage; decisions go through people, not autopilot.",
    icon: FileText,
  },
];

export default function FiveMomentsSafetyJourneySection() {
  return (
    <section id="driver-safety-journey" className="relative w-full bg-white py-20 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            Driver Safety Journey
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Five moments where safety shows up
          </h2>
          <p className="font-sans text-base leading-relaxed text-gray-600">
            Driver Safety runs alongside the trip you already know — Booking and Trip stay the source of truth. These are the points where safety tools and review are built in.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map((moment, index) => {
            const Icon = moment.icon;
            return (
              <div
                key={index}
                className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5"
              >
                <div className="space-y-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-lg font-bold text-zinc-900">
                    {moment.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-gray-600">
                    {moment.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
