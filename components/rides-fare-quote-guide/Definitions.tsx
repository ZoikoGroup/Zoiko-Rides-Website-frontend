"use client";

import { useEffect, useRef, useState } from "react";

const definitions = [
  {
    title: "Time & distance",
    description:
      "Reflects your route and how long it takes, under normal conditions.",
  },
  {
    title: "Airport, toll & local fees",
    description:
      "Set by the airport, road authority or locality — passed through, not set by Zoiko.",
  },
  {
    title: "Demand adjustment",
    description: "Reflects current conditions in your area.",
    note: "Not a fixed multiplier or cap",
  },
  {
    title: "Contract pricing",
    description:
      "Applies only under a negotiated Business agreement in effect for your trip.",
  },
  {
    title: "Promotions",
    description:
      "Applied only when a valid, currently active promotion is attached to your trip.",
  },
  {
    title: "Tax",
    description:
      "Determined by your jurisdiction and applied automatically where required.",
  },
];

export default function Definitions() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      {/* BACKGROUND IMAGE */}
      <img
        src="/images/rides-fare-quote-guide/bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* VERY LIGHT OVERLAY */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[#101827]/20"
        aria-hidden="true"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-6">
        {/* HEADER */}
        <div className="flex flex-col items-start gap-3.5">
          <div>
            <p className="text-xs font-semibold leading-5 tracking-tight text-blue-500">
              DEFINITIONS
            </p>

            <h2 className="mt-2 max-w-[800px] text-3xl font-bold leading-10 tracking-tight text-white sm:text-4xl">
              Plain-English terms, kept conditional
            </h2>
          </div>

          <p className="max-w-[600px] text-sm font-normal leading-6 text-gray-300 sm:text-base">
            These are policy-dependent inputs, not universal rules that apply
            to every trip.
          </p>
        </div>

        {/* DEFINITION CARDS */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {definitions.map((definition, index) => (
            <DefinitionCard
              key={definition.title}
              title={definition.title}
              description={definition.description}
              note={definition.note}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DefinitionCard({
  title,
  description,
  note,
  index,
}: {
  title: string;
  description: string;
  note?: string;
  index: number;
}) {
  return (
    <div
      className="group flex min-h-[150px] flex-col rounded-2xl border border-slate-600/80 bg-[#111827]/80 p-5 backdrop-blur-[1px] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:bg-[#111827]/90 hover:shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
      style={{
        transitionDelay: `${index * 60}ms`,
      }}
    >
      <h3 className="text-base font-bold leading-6 text-white transition-colors duration-300 group-hover:text-blue-300">
        {title}
      </h3>

      <div className="mt-1 flex flex-wrap items-start gap-2.5">
        <p className="text-xs font-normal leading-5 text-gray-300">
          {description}
        </p>

        {note && (
          <span className="inline-flex rounded-full bg-gray-200 px-2 py-[3px] text-xs font-normal leading-4 text-red-600">
            {note}
          </span>
        )}
      </div>
    </div>
  );
}