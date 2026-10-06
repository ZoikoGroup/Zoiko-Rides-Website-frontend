"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";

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
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="safety-alert"
      ref={sectionRef}
      className="w-full border-y border-yellow-500/30 bg-gradient-to-r from-yellow-950 to-zinc-900 py-8 font-['Space_Grotesk'] sm:py-9"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
        {/* Left Content */}
        <div
          className={`flex items-start gap-4 transition-all duration-700 ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-6 opacity-0"
          }`}
        >
          {/* Triangle Warning Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-500/20">
            <TriangleAlert
              className="h-6 w-6 text-yellow-500"
              strokeWidth={2}
            />
          </div>

          {/* Text */}
          <div className="max-w-[560px]">
            <h2 className="text-base font-bold leading-6 text-white sm:text-lg">
              Immediate safety concern or active-trip emergency?
            </h2>

            <p className="mt-1.5 text-sm font-normal leading-5 text-orange-300">
              This is a separate, priority path — it bypasses general support
              routing and stays available even if general Business Support is
              degraded.
            </p>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/safety"
          className={`inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-yellow-500 px-6 py-3 text-center text-sm font-bold text-orange-950 transition-all duration-500 hover:-translate-y-0.5 hover:bg-yellow-400 hover:shadow-lg sm:text-base ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-6 opacity-0"
          }`}
        >
          Urgent safety help
        </Link>
      </div>
    </section>
  );
}