"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Accessibility() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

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

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center gap-8 px-5 sm:px-8 md:flex-row md:gap-10 lg:gap-12">

        {/* Image */}
        <div
          className={`w-full shrink-0 overflow-hidden rounded-[20px] transition-all duration-700 ease-out md:w-[38%] ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
          }`}
        >
          <img
            src="/images/rider-support/accessibility.png"
            alt="Accessibility and assistance support"
            className="h-auto w-full rounded-[20px] object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
          />
        </div>

        {/* Content */}
        <div
          className={`flex w-full flex-col items-start gap-6 transition-all duration-700 delay-150 ease-out md:w-[62%] ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-10 opacity-0"
          }`}
        >
          {/* Heading */}
          <div className="flex w-full flex-col items-start gap-6">
            <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
              FIRST-CLASS, NOT &quot;OTHER&quot;
            </p>

            <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
              Accessibility &amp; assistance support
            </h2>
          </div>

          {/* Description + CTA */}
          <div className="flex w-full max-w-[522px] flex-col items-start gap-2.5">
            <p className="text-sm font-normal leading-5 text-[#525252] sm:text-base">
              Accessibility gets its own dedicated path — not folded into a
              catch-all category. We only collect the minimum context needed
              to help.
            </p>

            <p className="pb-2.5 text-sm font-normal leading-5 text-[#525252] sm:text-base">
              We never infer a disability or pull unrelated profile
              information into this flow.
            </p>

            <Link
              href="/accessibility"
              className="rounded-full bg-[#2457FF] px-6 py-3.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1744D1] hover:shadow-[0_10px_25px_-10px_rgba(36,87,255,0.7)] active:translate-y-0 sm:text-base"
            >
              Continue to accessibility support
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}