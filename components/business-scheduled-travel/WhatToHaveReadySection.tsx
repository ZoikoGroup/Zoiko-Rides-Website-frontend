"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  defaultChecked: boolean;
}

const initialChecklistItems: ChecklistItem[] = [
  {
    id: "route",
    label: "Route",
    description: "Pickup, destination and any regular route you’ll repeat.",
    defaultChecked: true,
  },
  {
    id: "timing",
    label: "Timing",
    description: "The date and time, or how often the ride repeats.",
    defaultChecked: true,
  },
  {
    id: "passengers",
    label: "Passengers",
    description:
      "Who’s traveling, and whether delegate or guest rules apply.",
    defaultChecked: false,
  },
  {
    id: "accessibility",
    label: "Accessibility",
    description: "Any assistance or vehicle features needed.",
    defaultChecked: true,
  },
  {
    id: "policy",
    label: "Policy and approval",
    description: "Whether your organization needs to approve it.",
    defaultChecked: false,
  },
  {
    id: "billing",
    label: "Billing",
    description:
      "The cost center or billing details, set in your business controls.",
    defaultChecked: false,
  },
  {
    id: "exceptions",
    label: "Known exceptions",
    description:
      "Holidays or dates to skip, where the product supports it.",
    defaultChecked: false,
  },
];

export default function WhatToHaveReadySection() {
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>(() => {
    const state: Record<string, boolean> = {};
    initialChecklistItems.forEach((item) => {
      state[item.id] = item.defaultChecked;
    });
    return state;
  });

  const toggleItem = (id: string) => {
    setCheckedState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = Object.values(checkedState).filter(Boolean).length;
  const totalCount = initialChecklistItems.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <section className="w-full bg-[#F8FAFC] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        
        {/* Left Column */}
        <div className="flex w-full flex-col lg:w-[380px] lg:shrink-0">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            What to have ready
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-7 text-[#475569]">
            Tick things off as you go. This list stays on this page and isn’t saved or sent anywhere.
          </p>

          <div className="relative mt-8 h-72 w-full overflow-hidden rounded-3xl shadow-sm ring-1 ring-black/5">
            <Image
              src="/images/business-scheduled-travel/Passenger working on a laptop in the back seat.png"
              alt="Passenger working on laptop in back seat of Zoiko Rides vehicle"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 380px"
            />
          </div>
        </div>

        {/* Right Interactive Checklist Card */}
        <div className="flex flex-1 flex-col rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm">
          
          {/* Progress Header */}
          <div className="flex items-center gap-4 pb-4">
            <span className="font-['Inter'] text-sm font-semibold text-[#0B1528] sm:text-base">
              {completedCount} of {totalCount} ready
            </span>
            <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full bg-teal-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Checklist Items */}
          <div className="mt-2 flex flex-col divide-y divide-gray-100">
            {initialChecklistItems.map((item) => {
              const isChecked = !!checkedState[item.id];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex items-start gap-4 py-4 text-left transition-colors hover:bg-gray-50/60 sm:px-2 rounded-xl"
                >
                  {/* Custom Checkbox */}
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors ${
                      isChecked
                        ? "border-emerald-700 bg-emerald-700 text-white"
                        : "border-gray-400 bg-white"
                    }`}
                  >
                    {isChecked && <Check className="h-4 w-4 stroke-[2.5]" />}
                  </span>

                  {/* Text Details */}
                  <div className="flex flex-col">
                    <span
                      className={`font-['Inter'] text-base font-bold ${
                        isChecked ? "text-gray-500 line-through" : "text-[#0B1528]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-['Inter'] text-sm leading-5 text-[#475569]">
                      {item.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
