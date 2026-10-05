"use client";

import React, { useState } from "react";
import {  Luggage, Clock, Accessibility, CarFront,  SlidersVertical, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const HELP_TOPICS = [
  {
    id: "not-available",
    title: "The ride option I wanted isn’t available",
    icon: CarFront,
  },
  {
    id: "different-vehicle",
    title: "I need a different vehicle or service",
    icon: SlidersVertical,
  },
  {
    id: "space-luggage",
    title: "I need more passenger or luggage space",
    icon: Luggage,
  },
  {
    id: "timing-help",
    title: "I need help with timing",
    icon: Clock,
  },
  {
    id: "accessibility",
    title: "I need accessibility or assistance features",
    icon: Accessibility,
  },
  {
    id: "terminal-review",
    title: "My airport or terminal details need review",
    icon: MapPin,
  },
];

export function HelpTopicsSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("not-available");

  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <ScrollReveal className="flex flex-col items-start gap-4 max-w-[700px]">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight tracking-tight">
            What do you need help with?
          </h2>
          <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
            Pick the closest match. It changes which details we ask about, not your booking.
          </p>
        </ScrollReveal>

        {/* 6 Cards Grid (3 cols on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pt-10">
          {HELP_TOPICS.map((topic, index) => {
            const Icon = topic.icon;
            const isSelected = selectedTopic === topic.id;

            return (
              <ScrollReveal key={topic.id} delay={index * 0.06} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  className="w-full h-full text-left bg-white rounded-2xl p-6 sm:p-7 transition-all duration-200  flex flex-col justify-between gap-6 shadow-xs hover:shadow-md "
                    
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-[#2457FF] shrink-0">
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>

                   
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-semibold font-sans text-neutral-900 leading-snug">
                      {topic.title}
                    </h3>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
