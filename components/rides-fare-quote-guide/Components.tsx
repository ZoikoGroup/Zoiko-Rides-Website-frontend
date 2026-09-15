"use client";

import { useEffect, useRef, useState } from "react";

type ComponentType = "orange" | "blue" | "gray";

type ComponentItem = {
  title: string;
  description: string;
  status: string;
  type: ComponentType;
};

const components: ComponentItem[] = [
  {
    title: "Base fare",
    description: "A starting amount for the ride type selected.",
    status: "May apply",
    type: "orange",
  },
  {
    title: "Time & distance",
    description: "Reflects the route and conditions of your specific trip.",
    status: "May apply",
    type: "orange",
  },
  {
    title: "Selected product",
    description:
      "Comfort, XL, Premium and Accessible can price differently.",
    status: "May apply",
    type: "orange",
  },
  {
    title: "Reservation premium",
    description:
      "Applies only when you schedule a ride in advance.",
    status: "Market-dependent",
    type: "blue",
  },
  {
    title: "Airport / toll / local fees",
    description:
      "Set by the airport, road authority or locality — not by Zoiko.",
    status: "When applicable",
    type: "orange",
  },
  {
    title: "Demand adjustment",
    description:
      "Reflects current supply and demand for your area and time.",
    status: "Market-dependent",
    type: "blue",
  },
  {
    title: "Contract price",
    description:
      "Applies only where a negotiated Business rate is in effect.",
    status: "Not applicable to most riders",
    type: "gray",
  },
  {
    title: "Promotions",
    description:
      "Applied only when a valid, active promotion is attached.",
    status: "When applicable",
    type: "orange",
  },
  {
    title: "Tax",
    description:
      "Set by your jurisdiction, applied automatically where required.",
    status: "May apply",
    type: "orange",
  },
];

export default function Components() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`overflow-hidden bg-gray-100 px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">

        {/* HEADER */}
        <div className="flex flex-col items-start gap-3.5">
          <div>
            <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
              WHAT CAN CONTRIBUTE
            </p>

            <h2 className="mt-2 max-w-[700px] text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Components that may apply to your quote.
            </h2>
          </div>

          <p className="max-w-[500px] text-base leading-6 text-slate-600">
            Not every component applies to every trip. Each one is
            conditional — on your product, market and policy.
          </p>
        </div>

        {/* COMPONENT CARDS */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {components.map((component, index) => (
            <ComponentCard
              key={component.title}
              title={component.title}
              description={component.description}
              status={component.status}
              type={component.type}
              index={index}
            />
          ))}
        </div>

        {/* NOTE */}
        <div className="mt-5 flex items-start gap-2">
          <div className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-orange-400" />

          <p className="text-sm leading-5 text-slate-600">
            This list explains what can generally factor into a quote — it
            is not a breakdown of your price and includes no real figures.
          </p>
        </div>

      </div>
    </section>
  );
}

function ComponentCard({
  title,
  description,
  status,
  type,
  index,
}: {
  title: string;
  description: string;
  status: string;
  type: ComponentType;
  index: number;
}) {
  return (
    <div
      className="group flex min-h-[210px] flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(0,0,0,0.08)]"
      style={{
        transitionDelay: `${index * 50}ms`,
      }}
    >
      {/* TITLE */}
      <h3 className="text-base font-bold leading-6 text-gray-900">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="mt-2 text-sm leading-5 text-slate-600">
        {description}
      </p>

      {/* STATUS */}
      <div className="mt-auto pt-5">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold leading-4 transition-transform duration-300 group-hover:scale-[1.02] ${
            type === "orange"
              ? "bg-orange-50 text-orange-600"
              : type === "blue"
                ? "bg-blue-50 text-blue-600"
                : "bg-gray-100 text-gray-600"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}