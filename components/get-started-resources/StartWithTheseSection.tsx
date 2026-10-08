"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function StartWithTheseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#F5F5F4] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Start with these
        </h2>

        {/* 2-Column Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[500px_1fr]">
          {/* Left Card - Large with Image */}
          <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            {/* Image */}
            <div className="relative h-48 w-full overflow-hidden bg-gray-100 sm:h-52">
              <Image
                src="/images/get-started-resources/image (1).png"
                alt="Setting up your Business account"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 font-['Inter'] text-xs font-semibold leading-4 text-[#475569]">
                  Guide
                </span>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 font-['Inter'] text-xs font-semibold leading-4 text-[#0284C7]">
                  Current
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-4 font-['Space_Grotesk'] text-xl font-semibold leading-7 text-[#0B1528]">
                Setting up your Business account
              </h3>

              {/* Description */}
              <p className="mt-2 font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
                Understand what&apos;s needed and the order to do it in.
              </p>

              {/* CTA */}
              <div className="mt-auto pt-6">
                <a
                  href="#find-resource"
                  className="inline-flex items-center gap-1 font-['Inter'] text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  Read guide 
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Two Stacked Cards */}
          <div className="flex flex-col gap-6">
            {/* Right Card 1 */}
            <div className="group flex flex-1 flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-['Space_Grotesk'] text-xl font-semibold leading-7 text-[#0B1528]">
                    Before you invite travelers
                  </h3>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 font-['Inter'] text-xs font-semibold leading-4 text-[#475569]">
                      Checklist
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 font-['Inter'] text-xs font-semibold leading-4 text-[#0284C7]">
                      Current
                    </span>
                  </div>
                </div>

                <p className="font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
                  What to prepare and how roles work.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href="#find-resource"
                  className="inline-flex items-center gap-1 font-['Inter'] text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  View checklist
                </a>
              </div>
            </div>

            {/* Right Card 2 */}
            <div className="group flex flex-1 flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-['Space_Grotesk'] text-xl font-semibold leading-7 text-[#0B1528]">
                    Choosing your travel defaults
                  </h3>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 font-['Inter'] text-xs font-semibold leading-4 text-[#475569]">
                      Guide
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 font-['Inter'] text-xs font-semibold leading-4 text-[#0284C7]">
                      Current
                    </span>
                  </div>
                </div>

                <p className="font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
                  The settings that shape every booking.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href="#find-resource"
                  className="inline-flex items-center gap-1 font-['Inter'] text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  Read guide 
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
