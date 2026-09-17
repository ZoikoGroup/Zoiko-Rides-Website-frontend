"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package,
  CreditCard,
  Car,
  Accessibility,
  XCircle,
  Users,
  HelpCircle,
  CirclePlus,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface TopicItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  directHref?: string;
}

const topics: TopicItem[] = [
  {
    id: "lost-item",
    title: "Lost item",
    description: "Left something in a vehicle during a recent trip.",
    icon: <Package className="h-5 w-5 text-blue-600" />,
    directHref: "/lost-item",
  },
  {
    id: "fare-charge",
    title: "Fare, receipt or charge",
    description: "A question about what you were charged.",
    icon: <CreditCard className="h-5 w-5 text-blue-600" />,
  },
  {
    id: "ride-service",
    title: "Ride or service issue",
    description: "Something went wrong during the trip itself.",
    icon: <Car className="h-5 w-5 text-blue-600" />,
  },
  {
    id: "accessibility",
    title: "Accessibility issue",
    description: "An unmet assistance need or accessible-ride concern.",
    icon: <CirclePlus className="h-5 w-5 text-blue-600" />,
  },
  {
    id: "cancellation",
    title: "Cancellation or failed fulfillment",
    description: "A ride was cancelled or didn't happen as expected.",
    icon: <XCircle className="h-5 w-5 text-blue-600" />,
  },
  {
    id: "community-guideline",
    title: "Community-guideline concern",
    description: "Behavior or conduct that didn't meet expectations.",
    icon: <Users className="h-5 w-5 text-blue-600" />,
  },
  {
    id: "other",
    title: "Other non-emergency issue",
    description: "Anything else that isn't covered by the topics above.",
    icon: <HelpCircle className="h-5 w-5 text-blue-600" />,
    badge: "IF CONFIGURED",
  },
];

export default function SevenTopicsSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("fare-charge");

  const handleTopicSelect = (id: string, directHref?: string) => {
    setSelectedTopic(id);
    if (!directHref) {
      const detailsSection = document.getElementById("topic-details");
      if (detailsSection) {
        detailsSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="seven-topics" className="w-full bg-slate-50 py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
            SEVEN PLAIN-LANGUAGE TOPICS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            What&apos;s this about?
          </h2>
          <p className="max-w-[560px] font-['Inter'] text-base font-normal leading-relaxed text-zinc-600">
            A small, source-backed topic list with progressive disclosure — pick one to reveal only the fields that apply.
          </p>
        </div>

        {/* 7 Topics Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => {
            const isSelected = selectedTopic === topic.id;

            return (
              <div
                key={topic.id}
                className={`flex flex-col justify-between rounded-[20px] border bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                  isSelected
                    ? "border-blue-600 ring-2 ring-blue-600/20"
                    : "border-stone-200"
                }`}
              >
                <div className="flex flex-col gap-3">
                  {/* Badge if configured */}
                  {topic.badge && (
                    <div className="w-fit rounded-full bg-gray-200 px-2 py-0.5 font-['Inter'] text-[10px] font-bold text-zinc-600">
                      {topic.badge}
                    </div>
                  )}

                  {/* Icon Box */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                    {topic.icon}
                  </div>

                  <h3 className="pt-1 font-['Space_Grotesk'] text-base font-bold text-zinc-900">
                    {topic.title}
                  </h3>

                  <p className="font-['Inter'] text-xs font-normal leading-5 text-zinc-600">
                    {topic.description}
                  </p>
                </div>

                <div className="pt-5">
                  {topic.directHref ? (
                    <Link
                      href={topic.directHref}
                      className="font-['Inter'] text-xs font-bold text-blue-600 transition-colors hover:underline"
                    >
                      Start report →
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleTopicSelect(topic.id, topic.directHref)}
                      className="font-['Inter'] text-xs font-bold text-blue-600 transition-colors hover:underline cursor-pointer"
                    >
                      Start report →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
