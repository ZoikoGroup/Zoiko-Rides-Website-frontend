"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function StillNeedHelp() {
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
      className="relative w-full overflow-hidden bg-[#172554]"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/images/business-support/still-need-help.png')",
        }}
      />

      {/* Optional dark overlay for text readability */}
      <div className="absolute inset-0 bg-[#172554]/35" />

      {/* Content */}
      <div
        className={`relative mx-auto flex w-full max-w-[1152px] flex-col items-center px-4 py-16 text-center transition-all duration-700 sm:px-6 sm:py-20 lg:px-8 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* Heading */}
        <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-10 font-['Space_Grotesk']">
          Still need a hand?
        </h2>

        {/* Description */}
        <p className="mt-3 max-w-[620px] text-sm font-normal leading-6 text-gray-300 sm:text-base font-['Inter']">
          Get Business help, or sign in to continue with your
          organization&apos;s context.
        </p>

        {/* Buttons */}
        <div className="mt-4 flex w-full max-w-[640px] flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
          {/* Get Business Help */}
          <Link
            href="/support"
            className="flex w-full justify-center rounded-full bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-white outline outline-1 outline-offset-[-1px] outline-black/0 transition-all duration-300 hover:bg-blue-700 hover:-translate-y-0.5 sm:w-auto sm:text-base font-['Space_Grotesk']"
          >
            Get Business help
          </Link>

          {/* Business Sign In */}
          <Link
            href="/login"
            className="flex w-full justify-center rounded-full px-6 py-3.5 text-center text-sm font-semibold text-white outline outline-1 outline-offset-[-1px] outline-white/50 transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5 sm:w-auto sm:text-base font-['Space_Grotesk']"
          >
            Business sign in
          </Link>
        </div>

        {/* Create Account */}
        <Link
          href="/register"
          className="mt-5 text-xs font-normal leading-5 text-slate-300 transition-colors duration-300 hover:text-white sm:text-sm font-['Inter']"
        >
          New to Zoiko for Business?{" "}
          <span className="underline underline-offset-2">
            Create Business Account
          </span>
        </Link>
      </div>
    </section>
  );
}