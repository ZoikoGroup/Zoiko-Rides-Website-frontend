"use client";

import { useEffect, useRef } from "react";

const marketChecks = [
  {
    title: "Language Requirements",
    description:
      "Certain markets require basic language proficiency for communication",
  },
  {
    title: "Background Check",
    description:
      "We review your driving and criminal history to ensure community safety",
  },
  {
    title: "Work Authorization",
    description:
      "In some markets, we verify your right to work in that jurisdiction",
  },
  {
    title: "Medical Requirements",
    description:
      "Some areas require fitness or medical certifications to operate",
  },
  {
    title: "Policy Review",
    description:
      "You'll need to review and agree to market-specific policies",
  },
];

export default function MarketChecks() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".market-reveal");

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

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-zinc-900 px-5 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-36"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-4">
        {/* Heading */}
        <div className="market-reveal translate-y-8 opacity-0 transition-all duration-700 ease-out">
          <h2 className="font-inter text-3xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-4xl sm:leading-10">
            Additional Market Checks
          </h2>
        </div>

        {/* Description */}
        <div className="market-reveal max-w-[700px] translate-y-8 opacity-0 transition-all delay-100 duration-700 ease-out">
          <p className="font-inter text-sm font-normal leading-6 text-white/70 sm:text-base">
            Depending on where you want to drive, we may conduct additional
            verification checks to ensure community safety and regulatory
            compliance.
          </p>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-5 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {marketChecks.map((item, index) => (
            <div
              key={item.title}
              className="market-reveal group translate-y-10 rounded-2xl border border-slate-800 bg-gray-900 p-7 opacity-0 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-slate-700 hover:bg-gray-800 hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:p-8"
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              <div className="flex items-start gap-5">
                {/* Shield Icon */}
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-white transition-transform duration-300 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3L19 6V11.5C19 16.1 16.1 19.9 12 21C7.9 19.9 5 16.1 5 11.5V6L12 3Z"
                      stroke="#2563EB"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <path
                      d="M9 12L11 14L15 10"
                      stroke="#2563EB"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-inter text-base font-semibold leading-6 text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-inter text-xs font-normal leading-5 text-white/70">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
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

        .market-reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .market-reveal,
          .market-reveal.revealed {
            opacity: 1;
            transform: none;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}