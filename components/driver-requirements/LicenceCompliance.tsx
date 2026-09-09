"use client";

import { useEffect, useRef } from "react";

const complianceItems = [
  {
    title: "Valid Driver Licence",
    description:
      "Must not be suspended, revoked, or expired. Digital or physical copies accepted during application.",
  },
  {
    title: "Local Driving Permissions",
    description:
      "Operating permissions specific to your city or region. Some areas require additional permits.",
  },
  {
    title: "Compliance Documents",
    description:
      "Regional requirements vary—insurance, emissions tests, and vehicle checks may apply.",
  },
  {
    title: "Market-Specific Regulations",
    description:
      "Transportation regulations differ by jurisdiction. We'll guide you through what applies to your area.",
  },
];

export default function LicenceCompliance() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-36"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-4">
        {/* Heading */}
        <div className="reveal translate-y-8 opacity-0 transition-all duration-700 ease-out">
          <h2 className="font-inter text-3xl font-bold leading-tight tracking-[-0.02em] text-[#102A43] sm:text-4xl sm:leading-10">
            Driver Licence &amp; Local Compliance
          </h2>
        </div>

        {/* Description */}
        <div className="reveal max-w-[700px] translate-y-8 opacity-0 transition-all delay-100 duration-700 ease-out">
          <p className="font-inter text-sm font-normal leading-6 text-[#627D98] sm:text-base">
            Your driving credentials must be current and valid in the
            jurisdiction where you plan to operate.
          </p>
        </div>

        {/* Compliance Cards */}
        <div className="grid w-full grid-cols-1 gap-4 pt-6 pb-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {complianceItems.map((item, index) => (
            <div
              key={item.title}
              className="reveal group translate-y-10 rounded-2xl border border-[#E5E7EB] bg-white p-6 opacity-0 shadow-[0_1px_2px_rgba(16,42,67,0.02)] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#CBD5E1] hover:shadow-[0_14px_30px_rgba(16,42,67,0.08)]"
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Card Title */}
              <div className="flex min-h-[48px] items-center justify-center">
                <h3 className="font-inter text-center text-base font-semibold leading-6 text-[#102A43]">
                  {item.title}
                </h3>
              </div>

              {/* Card Description */}
              <div className="mt-3">
                <p className="font-inter text-center text-xs font-normal leading-5 text-[#627D98]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Information Banner */}
        <div
          className="reveal mt-2 flex translate-y-8 flex-col items-start gap-4 rounded-lg border-l-4 border-[#4C6FFF] bg-[#F1F5F9] px-5 py-5 opacity-0 transition-all duration-700 ease-out sm:flex-row sm:items-center sm:px-6"
          style={{
            transitionDelay: "550ms",
          }}
        >
          {/* Saved Info Icon */}
          <div className="flex size-8 shrink-0 items-center justify-center">
            <img
              src="/images/driver-requirements/info.png"
              alt=""
              className="size-8 object-contain"
            />
          </div>

          {/* Information Text */}
          <div className="flex flex-1 flex-col">
            <p className="pr-0 font-inter text-xs font-normal leading-5 text-[#102A43] sm:pr-4 sm:text-sm">
              Requirements differ depending on your jurisdiction. We recommend
              reviewing local transportation laws before applying to ensure you
              meet all standards for your area.
            </p>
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

        .reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .reveal,
          .reveal.revealed {
            opacity: 1;
            transform: none;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}