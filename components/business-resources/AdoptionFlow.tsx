"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  "Account setup",
  "Invite travelers",
  "Book & manage trips",
  "Guest & scheduled travel",
];

const resources = [
  {
    title: "Booking rides for your team",
    description: "Public guidance · Admins & travelers",
    href: "/business-employee-travel",
  },
  {
    title: "Arranging guest travel",
    description: "Public guidance · Admins",
    href: "/business-guest-travel",
  },
  {
    title: "Setting up recurring rides",
    description: "Public guidance · Available in select markets",
    href: "/schedule-ride",
  },
];

export default function AdoptionFlow() {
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
      ref={sectionRef}
      className="w-full bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1152px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* LEFT CONTENT */}
        <div
          className={`
            flex flex-col gap-3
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
            GETTING STARTED → OPERATIONS
          </p>

          {/* Heading */}
          <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl sm:leading-10">
            From setup to everyday travel
          </h2>

          {/* Description */}
          <p className="max-w-[540px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            Guidance is grouped to follow how teams actually adopt Zoiko Rides
            for Business — setup first, then day-to-day booking and trip
            management.
          </p>

          {/* Journey Steps */}
          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
            {steps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-2"
              >
                <span
                  className="
                    rounded-full
                    bg-[#F1F5F9]
                    px-4 py-2
                    font-['Inter']
                    text-xs
                    font-semibold
                    leading-5
                    text-[#2563EB]
                    transition-all duration-200
                    hover:-translate-y-0.5
                    hover:bg-[#EFF6FF]
                    hover:shadow-sm
                  "
                >
                  {step}
                </span>

                {index < steps.length - 1 && (
                  <ArrowRight
                    size={16}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#64748B]"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Resource List */}
          <div className="mt-4 flex flex-col gap-3">
            {resources.map((resource, index) => (
              <div
                key={resource.title}
                className={`
                  group
                  flex items-center justify-between gap-4
                  rounded-xl
                  border border-[#E5E7EB]
                  px-4 py-4
                  transition-all duration-500 ease-out
                  hover:-translate-y-0.5
                  hover:border-[#CBD5E1]
                  hover:bg-[#FAFAFA]
                  hover:shadow-[0_8px_22px_rgba(15,23,42,0.06)]
                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: visible
                    ? `${350 + index * 100}ms`
                    : "0ms",
                }}
              >
                {/* Text */}
                <div className="min-w-0">
                  <h3 className="font-['Inter'] text-sm font-semibold leading-5 text-[#111827]">
                    {resource.title}
                  </h3>

                  <p className="mt-1 font-['Inter'] text-xs font-normal leading-5 text-[#475569]">
                    {resource.description}
                  </p>
                </div>

                {/* Read Button */}
                <Link
                  href={resource.href}
                  className="
                    shrink-0
                    rounded-full
                    border border-[#111827]
                    px-4 py-2
                    font-['Inter']
                    text-xs
                    font-semibold
                    leading-5
                    text-[#111827]
                    transition-all duration-200
                    hover:bg-[#111827]
                    hover:text-white
                  "
                >
                  Read
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div
          className={`
            relative
            h-[280px]
            w-full
            overflow-hidden
            rounded-2xl
            transition-all duration-700 ease-out
            sm:h-[340px]
            lg:h-[360px]
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: "250ms",
          }}
        >
          <Image
            src="/images/business-resources/adoption-flow.png"
            alt="Zoiko Rides for Business travel management"
            fill
            priority={false}
            sizes="
              (max-width: 1023px) 100vw,
              50vw
            "
            className="
              object-cover
              transition-transform duration-700 ease-out
              hover:scale-105
            "
          />
        </div>
      </div>
    </section>
  );
}