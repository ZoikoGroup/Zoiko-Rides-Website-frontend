"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const solutions = [
  {
    id: "S1",
    title: "Employee & team travel",
    description:
      "Support employee- or administrator-arranged rides through governed Business booking and role capabilities.",
    note: "Availability and who can book depend on your organization setup.",
    link: "Explore →",
    href: "/business-employee-travel",
  },
  {
    id: "S2",
    title: "Guest & visitor transportation",
    description:
      "Arrange travel for people outside your organization account where guest booking is supported.",
    note: "Guest flow and availability vary by market/product.",
    link: "Explore →",
    href: "/business-guest-travel",
  },
  {
    id: "S3",
    title: "Scheduled & recurring transport",
    description:
      "Plan future or repeated travel when supported by the Business scheduling/capacity model.",
    note: "Scheduling and fulfillment terms depend on market, product and agreement.",
    link: "Explore →",
    href: "/schedule-ride",
  },
  {
    id: "S4",
    title: "Travel rules & delegated booking",
    description:
      "Govern who can arrange travel and how organization rules apply.",
    note: "Controls and self-service availability vary by configuration and maturity.",
    link: "Explore →",
    href: "/business-overview",
  },
  {
    id: "S5",
    title: "Cost allocation & business billing",
    description:
      "Connect business travel to approved billing entities, allocation structures, statements and reporting.",
    note: "Commercial terms and self-service availability vary.",
    link: "Explore →",
    href: "/business-pricing",
  },
  {
    id: "S6",
    title: "Journey visibility & support",
    description:
      "Give authorized teams appropriate journey context and access to the right support path.",
    note: "Visibility is role-scoped; safety and support use separate governed channels.",
    link: "Explore →",
    href: "/business-support",
  },
  {
    id: "S7",
    title: "Not sure where to start?",
    description:
      "Use the setup finder above, or review How it works and Business overview for a broader orientation before choosing a path.",
    note: "",
    link: "Use the setup finder →",
    href: "#setup",
  },
];

export default function SolutionMap() {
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
      { threshold: 0.1 }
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
        {/* Header */}
        <div
          className={`flex flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-600">
            SEVEN STARTING POINTS
          </p>

          <h2 className="text-3xl font-bold leading-10 text-black sm:text-4xl">
            Solution family map
          </h2>
        </div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <article
              key={solution.id}
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
              className={`group flex min-h-[370px] flex-col rounded-2xl border border-yellow-200 bg-white p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              {/* Number */}
              <div className="mb-3.5 flex h-7 w-7 items-center justify-center rounded-2xl bg-gray-100">
                <span className="text-xs font-bold leading-4 text-blue-600">
                  {solution.id}
                </span>
              </div>

              {/* Title */}
              <h3 className="min-h-12 text-base font-bold leading-6 text-black">
                {solution.title}
              </h3>

              {/* Description */}
              <p className="mt-2.5 text-xs leading-5 text-gray-700">
                {solution.description}
              </p>

              {/* Spacer / Note */}
              <div className="mt-auto pt-8">
                {solution.note && (
                  <p className="min-h-11 text-xs leading-4 text-gray-600">
                    {solution.note}
                  </p>
                )}

                {/* Link */}
                <Link
                  href={solution.href}
                  className="mt-5 inline-block text-xs font-bold leading-5 text-blue-600 transition-all duration-200 group-hover:translate-x-1"
                >
                  {solution.link}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}