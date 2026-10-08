"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Plane,
  Car,
  UserRound,
  CalendarDays,
  FileCheck2,
  Users,
  Sheet,
  ShieldCheck,
} from "lucide-react";

const tasks = [
  {
    title: "Get started",
    description:
      "Set up your Business account, invite your first travelers and configure defaults.",
    icon: Plane,
    href: "/get-started-resources",
  },
  {
    title: "Book & manage travel",
    description:
      "Book rides for employees, manage in-progress trips and handle changes.",
    icon: Car,
    href: "/book-manage-travel",
  },
  {
    title: "Guest travel",
    description:
      "Arrange rides for clients, candidates and other guests outside your roster.",
    icon: UserRound,
    href: "/business-guest-travel",
  },
  {
    title: "Scheduled travel",
    description:
      "Set up recurring or scheduled rides for regular routes and commutes.",
    icon: CalendarDays,
    href: "/business-scheduled-travel",
  },
  {
    title: "Policies & approvals",
    description:
      "Define travel policies and approval steps for your organization.",
    icon: FileCheck2,
    href: "/policies-approvals",
  },
  {
    title: "People & delegates",
    description:
      "Manage travelers, roles and delegated booking permissions.",
    icon: Users,
    href: "/business-people-delegates",
  },
  {
    title: "Costs, billing & reporting",
    description:
      "Understand cost allocation, statements and travel reporting basics.",
    icon: Sheet,
    href: "/cost-billing-reporting",
  },
  {
    title: "Safety & accessibility",
    description:
      "Safety features, emergency guidance and accessibility support for teams.",
    icon: ShieldCheck,
    href: "/business-safety-accessibility",
  },
];

export default function TaskGuide() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="task-guide"
      ref={sectionRef}
      className="w-full bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px]">

        {/* Section Header */}
        <div
          className={`
            mb-8 flex flex-col gap-3
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
        >
          {/* Label */}
          <p className="font-['Inter'] text-xs font-semibold leading-5 tracking-tight text-[#2563EB]">
            BROWSE BY TASK
          </p>

          {/* Heading */}
          <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl sm:leading-10">
            Find guidance by what you&apos;re trying to do.
          </h2>

          {/* Description */}
          <p className="max-w-[936px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            Eight task areas cover setup through day-to-day travel management.
            Each links to current, source-approved guidance only.
          </p>
        </div>

        {/* Task Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tasks.map((task, index) => {
            const Icon = task.icon;

            return (
              <article
                key={task.title}
                className={`
                  group
                  flex min-h-[220px] flex-col
                  rounded-2xl
                  border border-[#E5E7EB]
                  bg-white
                  px-5 pt-5 pb-6
                  shadow-[0_1px_2px_rgba(15,23,42,0.02)]
                  transition-all duration-500 ease-out

                  hover:-translate-y-1
                  hover:border-[#BFDBFE]
                  hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)]

                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: visible
                    ? `${150 + index * 80}ms`
                    : "0ms",
                }}
              >

                {/* Icon Container */}
                <div
                  className="
                    flex h-10 w-10
                    shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-[#F1F5F9]

                    transition-all duration-300
                    group-hover:scale-105
                    group-hover:bg-[#EFF6FF]
                  "
                >
                  <Icon
                    size={21}
                    strokeWidth={1.8}
                    className="
                      text-[#111827]
                      transition-all duration-300
                      group-hover:text-[#2563EB]
                      group-hover:scale-110
                    "
                  />
                </div>

                {/* Card Content */}
                <div className="mt-4">
                  <h3 className="font-['Inter'] text-base font-semibold leading-6 text-[#111827]">
                    {task.title}
                  </h3>

                  <p className="mt-2 font-['Inter'] text-xs font-normal leading-5 text-[#475569]">
                    {task.description}
                  </p>
                </div>

                {/* Resource Link */}
                <Link
                  href={task.href}
                  className="
                    mt-auto
                    pt-5
                    text-left
                    font-['Inter']
                    text-xs
                    font-semibold
                    leading-5
                    text-[#2563EB]
                    transition-colors duration-200
                    hover:text-[#1D4ED8]
                  "
                >
                  <span
                    className="
                      inline-flex
                      items-center
                      gap-1
                      transition-transform duration-200
                      group-hover:translate-x-1
                    "
                  >
                    View resources
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>

              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}