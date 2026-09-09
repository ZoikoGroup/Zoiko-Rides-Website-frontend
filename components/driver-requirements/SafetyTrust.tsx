"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const safetyItems = [
  {
    title: "Identity Security",
    description:
      "We use advanced technology to verify and protect your identity throughout the process",
  },
  {
    title: "Community Safety",
    description:
      "Background checks and behavioral standards ensure everyone using Zoiko is safe",
  },
  {
    title: "Account Protection",
    description:
      "Your account is protected with encryption and security protocols throughout",
  },
  {
    title: "Human Review Process",
    description:
      "Our safety team reviews all applications for final approval and verification",
  },
];

export default function SafetyTrust() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".safety-reveal");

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
      className="w-full bg-[#102A43] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 xl:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1152px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* =========================================================
            IMAGE
        ========================================================= */}
        <div
          className="safety-reveal relative h-[300px] translate-y-8 overflow-hidden rounded-[20px] opacity-0 transition-all duration-700 ease-out sm:h-[380px] lg:h-[440px]"
          style={{
            transitionDelay: "100ms",
          }}
        >
          <Image
            src="/images/driver-requirements/safety-trust.png"
            alt="Safety and account trust"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out hover:scale-105"
          />
        </div>

        {/* =========================================================
            CONTENT
        ========================================================= */}
        <div className="flex w-full flex-col">
          {/* Heading */}
          <div className="safety-reveal translate-y-8 opacity-0 transition-all duration-700 ease-out">
            <h2 className="font-inter text-2xl font-bold leading-9 text-white sm:text-3xl">
              Safety &amp; Account Trust
            </h2>
          </div>

          {/* Items */}
          <div className="mt-7 flex flex-col gap-6">
            {safetyItems.map((item, index) => (
              <div
                key={item.title}
                className="safety-reveal group translate-y-8 opacity-0 transition-all duration-700 ease-out"
                style={{
                  transitionDelay: `${200 + index * 120}ms`,
                }}
              >
                <h3 className="font-inter text-base font-semibold leading-6 text-white transition-colors duration-300 group-hover:text-blue-200">
                  {item.title}
                </h3>

                <p className="mt-1 font-inter text-xs font-normal leading-5 text-white/70 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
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

        .safety-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .safety-reveal,
          .safety-reveal.is-visible {
            opacity: 1;
            transform: none;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}