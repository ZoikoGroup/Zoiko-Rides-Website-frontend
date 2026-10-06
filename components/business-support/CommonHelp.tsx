"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  User,
  FileSpreadsheet,
  CalendarDays,
  MapPin,
  CircleCheck,
  Clock3,
} from "lucide-react";

const resources = [
  {
    title: "Managing users & roles",
    description: "Add, remove or adjust who can arrange travel.",
    icon: User,
    href: "/business-employee-travel",
  },
  {
    title: "Understanding your statement",
    description: "What's on a business statement, and how to read it.",
    icon: FileSpreadsheet,
    href: "/business-pricing",
  },
  {
    title: "Scheduling recurring rides",
    description: "Set up planned or repeated business travel.",
    icon: CalendarDays,
    href: "/schedule-ride",
  },
  {
    title: "Arranging a guest ride",
    description: "Book travel for someone outside your organization.",
    icon: MapPin,
    href: "/business-guest-travel",
  },
  {
    title: "Setting travel policies",
    description: "Govern who can book what, when and at whose cost.",
    icon: CircleCheck,
    href: "/business-solutions",
  },
  {
    title: "Account access & recovery",
    description: "Sign-in issues and organization access.",
    icon: Clock3,
    href: "/business-resources",
  },
];

export default function CommonHelp() {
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
          <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            SELF-SERVICE
          </span>

          <h2 className="mt-3.5 text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10">
            Common Business help
          </h2>

          <p className="mt-3 max-w-[620px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
            Quick answers for frequent topics — human help is always one click
            away if a resource doesn&apos;t cover it.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, index) => {
            const Icon = resource.icon;

            return (
              <Link
                key={resource.title}
                href={resource.href}
                className={`group block rounded-2xl border border-stone-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 80}ms`,
                }}
              >
                {/* Icon */}
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 transition-colors duration-300 group-hover:bg-blue-50">
                  <Icon
                    className="h-4 w-4 text-blue-600"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-3 text-sm font-bold leading-5 text-zinc-900">
                  {resource.title}
                </h3>

                {/* Description */}
                <p className="mt-1 pb-2 text-xs font-normal leading-5 text-zinc-600">
                  {resource.description}
                </p>

                {/* Link */}
                <span className="text-xs font-bold leading-4 text-blue-600 transition-all duration-300 group-hover:text-blue-700">
                  Open resource →
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom Support Routing */}
        <div
          className={`mt-3 flex flex-col gap-4 rounded-[10px] bg-[#F5F5F4] px-5 py-4 transition-all duration-700 sm:flex-row sm:items-center sm:justify-between ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-xs font-normal leading-5 text-zinc-600">
            Didn&apos;t find what you needed?
          </p>

          <a
            href="#"
            className="inline-flex w-full items-center justify-center rounded-full border border-zinc-900 px-6 py-3 text-center text-sm font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white sm:w-auto"
          >
            Continue to support routing
          </a>
        </div>
      </div>
    </section>
  );
}