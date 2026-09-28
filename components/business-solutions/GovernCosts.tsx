"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const cards = [
  {
    label: "S4 · Travel rules",
    title: "Give the right people the right access",
    description:
      "Use this starting point when the organization needs to govern who can book what, when, where or at whose cost, or when designated users arrange travel for others.",
    primary: "Create Business Account",
    primaryHref: "/create-business-account",
    secondary: "Resources",
    secondaryHref: "/business-resources",
  },
  {
    label: "S5 · Cost & billing",
    title: "Organize business travel costs and billing",
    description:
      "Use this starting point when the organization needs travel spend associated with approved billing entities, allocation structures, statements or reporting.",
    primary: "See Pricing",
    primaryHref: "/business-pricing",
    secondary: "Business sign in",
    secondaryHref: "/business/sign-in",
  },
];

export default function GovernCosts() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-9 px-5 sm:px-8 lg:px-12 xl:px-20 2xl:px-36">
        {/* Heading */}
        <div
          className={`flex flex-col items-center gap-3.5 text-center transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-600">
            S4 &amp; S5 · GOVERN &amp; ORGANIZE COSTS
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-10 text-black sm:text-4xl">
            Set travel rules, and organize costs
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {cards.map((card, index) => (
            <article
              key={card.label}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
              className={`group flex min-h-[320px] flex-col rounded-[20px] border border-yellow-200 bg-white p-6 transition-all duration-700 ease-out sm:p-7 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              {/* Label */}
              <div className="w-fit rounded-full bg-gray-100 px-3.5 py-1.5">
                <span className="text-xs font-bold leading-4 tracking-tight text-blue-600">
                  {card.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-3 max-w-[560px] text-xl font-bold leading-7 text-blue-900 sm:text-2xl sm:leading-7">
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-3 max-w-[700px] text-sm leading-5 text-gray-700">
                {card.description}
              </p>

              {/* Buttons */}
              <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:flex-wrap">
                <Link
                  href={card.primaryHref}
                  className="rounded-full bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md sm:text-base inline-flex items-center justify-center"
                >
                  {card.primary}
                </Link>

                <Link
                  href={card.secondaryHref}
                  className="rounded-full border border-blue-900 px-6 py-3.5 text-center text-sm font-semibold text-blue-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 sm:text-base inline-flex items-center justify-center"
                >
                  {card.secondary}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}