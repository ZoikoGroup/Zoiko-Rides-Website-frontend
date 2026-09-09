"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const documents = [
  "Valid Driver Licence",
  "Government-Issued ID",
  "Vehicle Registration",
  "Insurance (where applicable)",
];

const beforeYouBegin = [
  "Choose Your Market",
  "Review Requirements",
  "Update Contact Information",
  "Gather Vehicle Details",
];

function ChecklistCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="group w-full rounded-[20px] border border-[#E1E7ED] bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(16,42,67,0.08)] sm:p-8">
      {/* Card Heading */}
      <div className="mb-5">
        <h3 className="font-inter text-lg font-semibold leading-7 text-[#102A43]">
          {title}
        </h3>
      </div>

      {/* Checklist */}
      <div className="flex w-full flex-col">
        {items.map((item, index) => (
          <div
            key={item}
            className={`flex min-h-[45px] items-center border-[#E1E7ED] py-2.5 ${
              index !== items.length - 1 ? "border-b" : ""
            }`}
          >
            <p className="font-inter text-sm font-normal leading-5 text-[#627D98]">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GetReady() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".get-ready-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5F7FA] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 xl:px-16"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col">
        {/* =========================================================
            HEADING
        ========================================================= */}
        <div className="get-ready-reveal translate-y-8 text-center opacity-0 transition-all duration-700 ease-out">
          <h2 className="font-inter text-3xl font-bold leading-tight tracking-[-0.02em] text-[#102A43] sm:text-4xl sm:leading-10">
            Get ready before you apply
          </h2>
        </div>

        {/* =========================================================
            MAIN CONTENT
        ========================================================= */}
        <div className="mt-8 grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
          {/* =======================================================
              LEFT — CARDS
          ======================================================= */}
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Documents */}
            <div
              className="get-ready-reveal translate-y-10 opacity-0 transition-all duration-700 ease-out"
              style={{
                transitionDelay: "150ms",
              }}
            >
              <ChecklistCard
                title="Documents to Prepare"
                items={documents}
              />
            </div>

            {/* Before You Begin */}
            <div
              className="get-ready-reveal translate-y-10 opacity-0 transition-all duration-700 ease-out"
              style={{
                transitionDelay: "250ms",
              }}
            >
              <ChecklistCard
                title="Before You Begin"
                items={beforeYouBegin}
              />
            </div>
          </div>

          {/* =======================================================
              RIGHT — IMAGE
          ======================================================= */}
          <div
            className="get-ready-reveal relative min-h-[300px] translate-y-10 overflow-hidden rounded-[20px] border border-[#E1E7ED] bg-white opacity-0 transition-all duration-700 ease-out sm:min-h-[380px]"
            style={{
              transitionDelay: "350ms",
            }}
          >
            <Image
              src="/images/driver-requirements/get-ready.png"
              alt="Getting ready to apply"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              priority={false}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .font-inter {
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .get-ready-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .get-ready-reveal,
          .get-ready-reveal.is-visible {
            opacity: 1;
            transform: none;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}