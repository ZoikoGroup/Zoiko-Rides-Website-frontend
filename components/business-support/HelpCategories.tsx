"use client";

import { useEffect, useRef, useState } from "react";
import {
  Clock3,
  FileSpreadsheet,
  MapPin,
  Users,
  CircleCheck,
  ReceiptText,
  Lock,
  CirclePlus,
  CircleAlert,
} from "lucide-react";

const categories = [
  {
    title: "Ride or traveler help",
    description: "A specific trip, booking or traveler issue.",
    icon: CircleCheck,
  },
  {
    title: "Scheduled / recurring travel",
    description: "A planned or repeated business trip.",
    icon: Clock3,
  },
  {
    title: "Guest ride help",
    description: "A ride arranged for someone outside your organization.",
    icon: MapPin,
  },
  {
    title: "Organization & users",
    description: "Roles, delegates or organization setup.",
    icon: Users,
  },
  {
    title: "Policies & approvals",
    description: "Travel rules, authorization or approval behavior.",
    icon: CircleCheck,
  },
  {
    title: "Billing & statements",
    description: "Cost allocation, invoices or reporting.",
    icon: FileSpreadsheet,
  },
  {
    title: "Account access",
    description: "Sign-in, permissions or account recovery.",
    icon: Lock,
  },
  {
    title: "Technical & accessibility",
    description: "App issues or assistance requirements.",
    icon: CirclePlus,
  },
  {
    title: "Other",
    description: "Not seeing your issue? Start here instead.",
    icon: CircleAlert,
  },
];

export default function HelpCategories() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="help-categories"
      ref={sectionRef}
      className="w-full bg-white py-12 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-3.5">
            <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
              CHOOSE WHAT YOU NEED HELP WITH
            </span>

            <h2 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10">
              What&apos;s this about?
            </h2>

            <p className="max-w-[620px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
              Pick the category closest to your issue — we&apos;ll only ask
              the follow-up questions that are actually relevant.
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <a
                key={category.title}
                href="#support-intake"
                className={`group block rounded-2xl border border-stone-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 70}ms`,
                }}
              >
                {/* Icon */}
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 transition-all duration-300 group-hover:bg-blue-50">
                  <Icon
                    className="h-4 w-4 text-blue-600"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Content */}
                <div className="mt-3">
                  <h3 className="text-base font-bold leading-6 text-zinc-900">
                    {category.title}
                  </h3>

                  <p className="mt-1 text-xs font-normal leading-5 text-zinc-600">
                    {category.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}