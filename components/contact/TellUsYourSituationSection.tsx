"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface RoleOption {
  id: string;
  title: string;
  subtitle: string;
}

const roleOptions: RoleOption[] = [
  {
    id: "rider",
    title: "I'm a rider",
    subtitle: "Booking, trips, account",
  },
  {
    id: "driver",
    title: "I'm a driver",
    subtitle: "Vehicle, earnings, documents",
  },
  {
    id: "business",
    title: "I'm a guest or business user",
    subtitle: "Booked on someone's behalf",
  },
  {
    id: "other",
    title: "Something else",
    subtitle: "General inquiry",
  },
];

export default function TellUsYourSituationSection() {
  const [selectedRole, setSelectedRole] = useState<string>("rider");

  return (
    <section className="w-full bg-stone-100 py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-start lg:gap-14 lg:px-36">
        {/* Left Column: Heading & Description */}
        <div className="flex w-full flex-1 flex-col items-start gap-3 lg:max-w-[480px]">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-blue-600">
            STILL NOT SURE?
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
            Tell us a little about your situation
          </h2>
          <p className="pt-1 font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
            Two short steps — no wizard, no repeated questions. This narrows things down before you reach a real channel.
          </p>
        </div>

        {/* Right Column: Step Pills & Options Container */}
        <div className="flex w-full flex-1 flex-col items-start gap-4 lg:max-w-[580px]">
          {/* Step Badges Row */}
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-blue-600 px-3.5 py-1.5">
              <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 text-white">
                1 · Role
              </span>
            </div>
            <div className="rounded-full bg-stone-200 px-3.5 py-1.5">
              <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 text-gray-600">
                2 · Issue
              </span>
            </div>
            <div className="rounded-full bg-stone-200 px-3.5 py-1.5">
              <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 text-gray-600">
                3 · Channel
              </span>
            </div>
          </div>

          {/* Role Selection Box */}
          <div className="w-full overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
            {roleOptions.map((role, idx) => {
              const isSelected = selectedRole === role.id;
              const isLast = idx === roleOptions.length - 1;

              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={`flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors duration-150 cursor-pointer ${
                    !isLast ? "border-b border-stone-200" : ""
                  } ${isSelected ? "bg-blue-50/40" : "bg-white hover:bg-stone-50"}`}
                >
                  {/* Radio Button */}
                  <div
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-all ${
                      isSelected
                        ? "border border-blue-600 bg-white"
                        : "border border-neutral-400 bg-white"
                    }`}
                  >
                    {isSelected && (
                      <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    )}
                  </div>

                  {/* Text Details */}
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-sm font-semibold leading-6 text-zinc-900">
                      {role.title}
                    </span>
                    <span className="font-['Inter'] text-xs font-normal leading-5 text-gray-500">
                      {role.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
