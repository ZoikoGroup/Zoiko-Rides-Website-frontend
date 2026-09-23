"use client";

import { useEffect, useRef, useState } from "react";

const changes = [
  {
    tag: "Quote expiry",
    title: "Your quote can expire",
    description:
      "If too much time passes before you confirm, we'll ask you to get a fresh quote.",
  },
  {
    tag: "Availability shifts",
    title: "Ride options can change",
    description:
      "What's eligible can shift between viewing options and confirming your trip.",
  },
  {
    tag: "Reassignment",
    title: "Your driver can change",
    description:
      "Assignment can be replaced before pickup without rewriting your original booking.",
  },
  {
    tag: "ETA updates",
    title: "ETA can shift",
    description:
      "Arrival estimates update with conditions — they're current info, not a guarantee.",
  },
  {
    tag: "Scheduled-ride risk",
    title: "Scheduled trips carry some risk",
    description:
      "Like any future plan, supply can vary by the time your pickup window arrives.",
  },
  {
    tag: "Fulfillment issues",
    title: "Cancellations & payment issues",
    description:
      "Occasionally a trip can't be fulfilled, or a payment or provider issue comes up — we'll route you to help.",
  },
];

export default function GoodToKnow() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-20 font-['Space_Grotesk'] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">
        {/* Header */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            Good to know
          </p>

          <h2 className="mt-3.5 max-w-[600px] text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            What can change along the way
          </h2>

          <p className="mt-4 max-w-[620px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
            Rides are a live, real-world service — here&apos;s the normal
            variability you might see, explained calmly and in advance.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {changes.map((change, index) => (
            <article
              key={change.tag}
              className={`group rounded-2xl border border-stone-200 bg-white p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-stone-300 hover:shadow-[0_12px_35px_-25px_rgba(0,0,0,0.3)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Tag */}
              <span className="inline-flex rounded-full bg-orange-100 px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight text-yellow-700 transition-colors duration-300 group-hover:bg-orange-200">
                {change.tag}
              </span>

              {/* Title */}
              <h3 className="mt-3 text-base font-bold leading-6 tracking-tight text-zinc-900">
                {change.title}
              </h3>

              {/* Description */}
              <p className="mt-1 text-sm font-normal leading-5 text-zinc-600">
                {change.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}