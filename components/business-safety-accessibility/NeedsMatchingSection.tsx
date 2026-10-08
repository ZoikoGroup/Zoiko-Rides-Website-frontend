"use client";

import {
  Car,
  Clock,
  MessageSquareText,
  HeartHandshake,
  BookmarkCheck,
  ArrowRight,
  CheckCircle2,
  Accessibility,
  Balloon,
  Cylinder,
} from "lucide-react";

const capabilities = [
  {
    title: "Mobility and vehicle",
    description:
      "Some rides need a specific vehicle or equipment. Availability comes from the booking flow.",
    icon: Accessibility,
  },
  {
    title: "Boarding and extra time",
    description:
      "Note extra time or help with boarding where the booking supports it.",
    icon: Clock,
  },
  {
    title: "Communication",
    description:
      "Choose a communication preference where the product offers one. No diagnosis needed.",
    icon: MessageSquareText,
  },
  {
    title: "Service animals and equipment",
    description:
      "See current accessibility guidance for what’s supported.",
    icon: Cylinder,
  },
  {
    title: "Saved or per ride",
    description:
      "Some needs can be saved, others are added for each ride, depending on the product.",
    icon: BookmarkCheck,
  },
];

export default function NeedsMatchingSection() {
  return (
    <section
      id="matching-section"
      className="w-full scroll-mt-20 bg-[#F4F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24"
    >
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Header */}
        <div className="max-w-[720px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            We match needs, not a yes-or-no box
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-7 text-[#475569]">
            Rather than asking “accessible?”, Zoiko Rides looks at the specific capabilities a trip needs. What’s available is confirmed when you book.
          </p>
        </div>

        {/* Visual Comparison: "Not like this" vs "Like this" */}
        <div className="mt-10 flex flex-col items-center gap-6 md:flex-row md:items-center">
          
          {/* Card 1: Not like this */}
          <div className="w-full rounded-2xl border border-gray-200 bg-white/70 p-6 opacity-75 shadow-sm md:w-[320px]">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-amber-700">
              Not like this
            </span>
            <div className="mt-4 flex items-center gap-3">
              <span className="font-['Inter'] text-base font-semibold text-[#0B1528]">
                Accessible?
              </span>
              <div className="flex gap-2">
                <span className="rounded-full border border-gray-300 px-3.5 py-1 text-sm font-semibold text-gray-500">
                  Yes
                </span>
                <span className="rounded-full border border-gray-300 px-3.5 py-1 text-sm font-semibold text-gray-500">
                  No
                </span>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden shrink-0 text-blue-600 md:block">
            <ArrowRight className="h-7 w-7" />
          </div>

          {/* Card 2: Like this */}
          <div className="w-full flex-1 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-teal-700">
              Like this
            </span>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 font-['Inter'] text-sm font-semibold text-teal-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                Wheelchair-accessible vehicle
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 font-['Inter'] text-sm font-semibold text-teal-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                Extra boarding time
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 font-['Inter'] text-sm font-semibold text-teal-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                Text-first communication
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 font-['Inter'] text-sm font-semibold text-teal-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                Space for equipment
              </span>
            </div>
          </div>

        </div>

        {/* 5 Capability Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="flex flex-col rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-100 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-['Space_Grotesk'] text-base font-semibold leading-snug text-[#0B1528]">
                  {cap.title}
                </h3>
                <p className="mt-2 font-['Inter'] text-xs leading-5 text-[#475569]">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
