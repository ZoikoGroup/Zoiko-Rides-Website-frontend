"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const featuredGuidance = [
  {
    title: "Setting up your Business account",
    description:
      "A walkthrough of account setup, defaults and inviting your first travelers.",
    type: "Guide",
    audience: "Admins",
    status: "Current",
    statusClass: "bg-[#F1F5F9] text-[#22C55E]",
    image: "/images/business-resources/business-account.png",
    href: "/get-started-resources",
  },
  {
    title: "Building an approval policy that fits your team",
    description:
      "How approval steps work and where they apply across trip types.",
    type: "Guide",
    audience: "Admins",
    status: "Current",
    statusClass: "bg-[#F1F5F9] text-[#22C55E]",
    image: "/images/business-resources/approval-policy.png",
    href: "/business-solutions",
  },
  {
    title: "Reading your Business cost reports",
    description:
      "What's included in standard reporting and where it's available.",
    type: "Guide",
    audience: "Available in select markets",
    status: "Limited scope",
    statusClass: "bg-[#FFF7ED] text-[#F97316]",
    image: "/images/business-resources/cost-reports.png",
    href: "/business-pricing",
  },
];

export default function Featured() {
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
      className="w-full bg-[#F5F5F4] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col">

        {/* Header */}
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
            FEATURED GUIDANCE
          </p>

          {/* Heading */}
          <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl sm:leading-10">
            Editorially selected, currently in effect.
          </h2>

          {/* Description */}
          <p className="max-w-[765px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            Shown only when a resource is explicitly selected as current —
            never based on popularity.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredGuidance.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={`
                group
                overflow-hidden
                rounded-2xl
                border border-[#E5E7EB]
                bg-white
                transition-all duration-500 ease-out
                hover:-translate-y-1.5
                hover:border-[#CBD5E1]
                hover:shadow-[0_16px_35px_rgba(15,23,42,0.10)]
                ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }
              `}
              style={{
                transitionDelay: visible
                  ? `${180 + index * 120}ms`
                  : "0ms",
              }}
            >
              {/* Image */}
              <div className="relative h-[200px] w-full overflow-hidden bg-[#E5E7EB]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="
                    (max-width: 767px) 100vw,
                    (max-width: 1023px) 50vw,
                    33vw
                  "
                  className="
                    object-cover
                    transition-transform duration-500 ease-out
                    group-hover:scale-105
                  "
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-col px-5 py-5">

                {/* Status */}
                <div
                  className={`
                    w-fit
                    rounded-full
                    px-2.5
                    py-1
                    font-['Inter']
                    text-xs
                    font-semibold
                    leading-4
                    ${item.statusClass}
                  `}
                >
                  {item.status}
                </div>

                {/* Title */}
                <h3 className="mt-3 font-['Inter'] text-base font-bold leading-6 text-[#111827]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-1 font-['Inter'] text-sm font-normal leading-5 text-[#475569]">
                  {item.description}
                </p>

                {/* Metadata */}
                <div className="mt-3 flex flex-wrap items-center gap-2.5 font-['Inter'] text-xs font-normal leading-4 text-[#475569]">
                  <span>{item.type}</span>

                  <span aria-hidden="true">·</span>

                  <span>{item.audience}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Preview Note */}
        <div
          className={`
            mt-5 flex items-start gap-2
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }
          `}
          style={{
            transitionDelay: visible ? "600ms" : "0ms",
          }}
        >
          {/* Orange Dot */}
          <div className="mt-1.5 h-2 w-2 shrink-0 rounded-[2px] bg-[#F97316]" />

          {/* Text */}
          <p className="font-['Inter'] text-xs font-normal leading-4 text-[#475569]">
            Card titles, summaries and statuses shown are sample content for
            design preview — production cards map 1:1 to approved Resource
            Registry records.
          </p>
        </div>
      </div>
    </section>
  );
}