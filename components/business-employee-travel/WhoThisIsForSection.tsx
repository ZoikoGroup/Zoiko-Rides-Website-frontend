"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface PersonaCard {
  title: string;
  quote: string;
  tag: string;
  image: string;
}

const personas: PersonaCard[] = [
  {
    title: "Employee traveler",
    quote: '"Can I arrange my own work ride, and what stays visible to my organization?"',
    tag: "Traveler",
    image: "/images/business-employee-travel/Driver's point of view for an employee ride.png",
  },
  {
    title: "Travel / People administrator",
    quote: '"Can I set who\'s eligible, apply policy, and see what I\'m accountable for?"',
    tag: "Administrator",
    image: "/images/business-employee-travel/Travel administrator reviewing trips.png",
  },
  {
    title: "Finance / Procurement",
    quote: '"Where does cost attribution come from, and what\'s the evidence trail?"',
    tag: "Payer",
    image: "/images/business-employee-travel/Finance reviewing cost attribution.png",
  },
];

export default function WhoThisIsForSection() {
  return (
    <section id="who-this-is-for" className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            WHO THIS IS FOR
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Different decision jobs, one governed journey
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal leading-7 text-zinc-600">
            Each audience has a different question to answer — not a feature bundle to browse.
          </p>
        </div>

        {/* 3 Persona Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {personas.map((persona, idx) => (
            <div
              key={idx}
              className="flex flex-col overflow-hidden rounded-[20px] border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Card Image */}
              <div className="relative h-48 w-full bg-slate-100">
                <Image
                  src={persona.image}
                  alt={persona.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-sans text-base font-bold text-zinc-900">
                    {persona.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs text-zinc-600 leading-relaxed italic">
                    {persona.quote}
                  </p>
                </div>

                <div className="mt-4">
                  <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 font-sans text-xs font-bold text-blue-600">
                    {persona.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Note */}
        <div className="flex items-start gap-2.5 pt-2">
          <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-zinc-500 text-[10px] text-zinc-500">
            i
          </div>
          <p className="font-sans text-xs text-zinc-500 leading-5">
            Mobility/travel program owners, HR/People/Workplace, executives/buyers and IT/Security/Privacy are also decision audiences for this page.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
