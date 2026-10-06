"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AdminFinance() {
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
      <div className="mx-auto grid w-full max-w-[1152px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* IMAGE */}
        <div
          className={`
            relative
            order-2
            h-[280px]
            w-full
            overflow-hidden
            rounded-2xl
            transition-all duration-700 ease-out
            sm:h-[340px]
            lg:order-1
            lg:h-[360px]
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-8 opacity-0"
            }
          `}
        >
          <Image
            src="/images/business-resources/admin-finance.png"
            alt="Administration and finance"
            fill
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

        {/* CONTENT */}
        <div
          className={`
            order-1
            flex flex-col gap-3
            transition-all duration-700 ease-out
            lg:order-2
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: "150ms",
          }}
        >
          {/* Label */}
          <p className="font-['Inter'] text-xs font-semibold leading-5 tracking-tight text-[#2563EB]">
            ADMINISTRATION &amp; FINANCE
          </p>

          {/* Heading */}
          <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl sm:leading-10">
            Policies, people and cost visibility
          </h2>

          {/* Description */}
          <p className="max-w-[540px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            Public documentation explains how these tools generally work.
            Your actual invoices, negotiated terms and balances always live in
            your authenticated Business console.
          </p>

          {/* Buttons */}
          <div className="mt-2.5 flex flex-wrap items-center gap-3">
            {/* Read Resource */}
            <Link
              href="/business-solutions"
              className="
                rounded-full
                border border-[#111827]
                px-5 py-2.5
                font-['Inter']
                text-sm
                font-semibold
                leading-5
                text-[#111827]
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-[#111827]
                hover:text-white
                hover:shadow-[0_6px_16px_rgba(15,23,42,0.12)]
              "
            >
              Read resource
            </Link>

            {/* Pricing */}
            <Link
              href="/business-pricing"
              className="
                group
                rounded-full
                px-5 py-2.5
                font-['Inter']
                text-sm
                font-semibold
                leading-5
                text-[#2563EB]
                transition-all duration-200
                hover:-translate-y-0.5
                hover:text-[#1D4ED8]
              "
            >
              <span className="inline-flex items-center gap-1">
                View Pricing
                <ArrowRight
                  size={16}
                  strokeWidth={1.8}
                  className="
                    transition-transform duration-200
                    group-hover:translate-x-1
                  "
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}