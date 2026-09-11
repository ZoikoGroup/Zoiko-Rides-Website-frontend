"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, CircleX } from "lucide-react";

const canDo = [
  "Route you to the right approved help path",
  "Explain policy, billing or account concepts",
  "Accept and track a support request with evidence",
  "Help guests get assistance without an account",
];

const cannotDo = [
  "Edit posted ledger entries or promise a refund",
  "Override your organization's policy decisions",
  "Show trip, payment or case status we haven't confirmed",
  "Access another organization's data or history",
];

export default function SupportLimits() {
  const sectionRef = useRef<HTMLDivElement>(null);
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
        threshold: 0.1,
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
      className="w-full bg-[#F5F5F4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500 font-['Inter']">
            GOOD TO KNOW
          </span>

          <h2 className="mt-3.5 max-w-[560px] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10 font-['Inter']">
            What Support can — and can&apos;t — do
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Support Can */}
          <div
            className={`rounded-[20px] border-x border-b border-stone-200 border-t-[3px] border-t-blue-600 bg-white px-5 py-6 transition-all duration-700 hover:-translate-y-1 hover:shadow-md sm:px-6 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="text-base font-bold leading-6 text-zinc-900 font-['Inter']">
              Support can
            </h3>

            <div className="mt-3.5 flex flex-col gap-2.5">
              {canDo.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CircleCheck
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
                    strokeWidth={1.8}
                  />

                  <p className="text-xs font-normal leading-5 text-zinc-600 font-['Inter']">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Support Can't */}
          <div
            className={`rounded-[20px] border-x border-b border-stone-200 border-t-[3px] border-t-zinc-500 bg-white px-5 py-6 transition-all duration-700 hover:-translate-y-1 hover:shadow-md ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{
              transitionDelay: "120ms",
            }}
          >
            <h3 className="text-base font-bold leading-6 text-zinc-900 font-['Inter']">
              Support can&apos;t
            </h3>

            <div className="mt-3.5 flex flex-col gap-2.5">
              {cannotDo.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CircleX
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500"
                    strokeWidth={1.8}
                  />

                  <p className="text-xs font-normal leading-5 text-zinc-600 font-['Inter']">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}