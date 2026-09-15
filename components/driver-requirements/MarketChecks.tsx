"use client";

import { useEffect, useRef } from "react";

const marketChecks = [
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
  {
    title: "Language Requirements",
    description:
      "Certain markets require basic language proficiency for communication",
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
      className="w-full bg-[#0F121C] px-6 py-20 sm:px-10 md:py-24 lg:px-16 xl:px-28"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center">
        {/* Header Section */}
        <div className="market-reveal flex max-w-[820px] flex-col items-center text-center opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[40px] md:leading-tight">
            Additional Market Checks
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-slate-400 sm:text-lg">
            Depending on where you want to drive, we may conduct additional
            verification checks to ensure community safety and regulatory
            compliance.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {marketChecks.map((item, index) => (
            <div
              key={item.title}
              className="market-reveal group flex flex-col justify-start rounded-[20px] border border-white/[0.04] bg-[#181E2B] p-8 opacity-0 translate-y-10 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-slate-700/60 hover:bg-[#1E2536] hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              style={{
                transitionDelay: `${120 + index * 80}ms`,
              }}
            >
              <h3 className="text-lg font-bold text-white transition-colors duration-200 group-hover:text-white sm:text-xl">
                {item.title}
              </h3>

              <p className="mt-3.5 text-sm font-normal leading-relaxed text-slate-400 transition-colors duration-200 group-hover:text-slate-300 sm:text-[15px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}