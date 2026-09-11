"use client";

import { useEffect, useRef, useState } from "react";
import { TriangleAlert } from "lucide-react";
import Link from "next/link";

export default function SafetyAlert() {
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
      className="w-full bg-[#172554] px-4 py-6 sm:px-6 lg:px-8"
    >
      <div
        className={`mx-auto flex w-full max-w-[1152px] flex-col gap-5 transition-all duration-700 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* Left Content */}
        <div className="flex min-w-0 items-start gap-4">
          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/15">
            <TriangleAlert
              className="h-5 w-5 text-orange-400"
              strokeWidth={2}
            />
          </div>

          {/* Text */}
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-base font-bold leading-6 text-white sm:text-lg font-['Space_Grotesk']">
              Immediate safety concern or active-trip emergency?
            </h2>

            <p className="w-full max-w-[540px] text-xs font-normal leading-5 text-orange-300 sm:text-sm font-['Inter']">
              This is a separate, priority path — it never enters the
              general support queue below.
            </p>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/support/safety"
          className="flex w-full shrink-0 justify-center rounded-full bg-orange-400 px-6 py-3.5 text-center text-sm font-bold text-orange-950 outline outline-1 outline-offset-[-1px] outline-transparent transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-300 sm:w-auto sm:text-base font-['Space_Grotesk']"
        >
          Urgent safety help
        </Link>
      </div>
    </section>
  );
}