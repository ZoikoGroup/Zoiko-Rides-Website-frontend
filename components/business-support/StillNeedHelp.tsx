"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function StillNeedHelp() {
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
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-transparent px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
    >
      {/* IMAGE CARD */}
      <div className="relative mx-auto h-[300px] w-full max-w-[1080px] overflow-hidden rounded-[16px] sm:h-[314px]">

        {/* Background Image */}
        <img
          src="/images/business-support/still-need-help.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-100"
        />

        {/* Content */}
        <div
          className={`relative z-10 flex h-full flex-col items-center justify-center px-5 text-center transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Heading */}
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[32px]">
            Still need a hand?
          </h2>

          {/* Description */}
          <p className="mt-2 max-w-[620px] font-['Inter'] text-xs leading-5 text-white sm:text-sm">
            Get Business help, or sign in to continue with your
            organization&apos;s context.
          </p>

          {/* Buttons */}
          <div className="mt-4 flex flex-col items-center justify-center gap-2.5 sm:flex-row">

            {/* Get Business Help */}
            <Link
              href="/support"
              className="rounded-full bg-blue-600 px-5 py-2.5 font-['Inter'] text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:px-6 sm:py-3 sm:text-sm"
            >
              Get Business help
            </Link>

            {/* Business Sign In */}
            <Link
              href="/login"
              className="rounded-full border border-white/50 px-5 py-2.5 font-['Inter'] text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 sm:px-6 sm:py-3 sm:text-sm"
            >
              Business sign in
            </Link>
          </div>

          {/* Create Account */}
          <Link
            href="/register"
            className="mt-4 font-['Inter'] text-xs leading-5 text-white/80 transition-colors duration-300 hover:text-white sm:text-sm"
          >
            New to Zoiko for Business?{" "}
            <span className="underline underline-offset-2">
              Create Business Account
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}