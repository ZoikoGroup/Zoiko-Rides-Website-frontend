"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const discussionTopics = [
  {
    id: "employee-travel",
    title: "Employee travel",
    description: "Arranging rides for your team.",
    icon: "/images/business-talk-to-sales/SVG.png"
  },
  {
    id: "guest-travel",
    title: "Guest travel",
    description: "Rides for visitors or clients.",
    icon: "/images/business-talk-to-sales/Vector.png"
  },
  {
    id: "airport-travel",
    title: "Airport travel",
    description: "Regular airport pickups and drop-offs.",
        icon: "/images/business-talk-to-sales/SVG (1).png"

  },
  {
    id: "scheduled-transport",
    title: "Scheduled / recurring transport",
    description: "Planned or repeated business travel.",
        icon: "/images/business-talk-to-sales/SVG (2).png"

  },
  {
    id: "policy-approvals",
    title: "Policy / approvals",
    description: "Travel rules and authorization.",
    icon:"/images/business-talk-to-sales/SVG (3).png"

  },
  {
    id: "billing-reporting",
    title: "Billing / cost allocation / reporting",
    description: "Finance structure and statements.",
    icon: "/images/business-talk-to-sales/SVG (4).png"

  },
  {
    id: "accessibility",
    title: "Accessibility",
    description: "Assistance requirements at scale.",
        icon: "/images/business-talk-to-sales/SVG (5).png"

  },
  {
    id: "security-privacy",
    title: "Security / privacy / integration",
    description: "Procurement and technical questions.",
        icon: "/images/business-talk-to-sales/SVG (6).png"

  },
  {
    id: "other",
    title: "Other",
    description: "Not seeing your topic? Tell us in the form below.",
        icon: "/images/business-talk-to-sales/SVG (7).png"

  },
];

export default function WhatCanWeDiscussSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("employee-travel");

  return (
    <ScrollReveal>
<section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            WHAT CAN WE DISCUSS?
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Pick what&apos;s closest to your need
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            These are conversation topics, not availability or eligibility confirmations — selecting one just helps us ask better follow-up questions.
          </p>
        </div>

        {/* 9 Topics Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {discussionTopics.map((topic) => {
            const isSelected = selectedTopic === topic.id;
            return (
              <div
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id
  </ScrollReveal>
  );
}
                className={`flex cursor-pointer flex-col justify-start rounded-2xl p-6 transition-all duration-200 ${
                  isSelected
                    ? "border-2 border-blue-600 bg-blue-50/40 shadow-md ring-2 ring-blue-600/20"
                    : "border border-slate-200/90 bg-white hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                  <img src={topic.icon}/>
                </div>

                <h3 className="mt-4 font-['Space_Grotesk'] text-base font-bold text-gray-900">
                  {topic.title}
                </h3>

                <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {topic.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
