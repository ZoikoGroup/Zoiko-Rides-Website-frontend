"use client";

import { useEffect, useRef, useState } from "react";

export default function StartingPoint() {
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
          src="/images/business-solutions/bg1.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-100"
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">

          {/* Heading */}
          <div
            className={`transition-all duration-1000 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[32px]">
              Found your starting point?
            </h2>
          </div>

          {/* Description */}
          <div
            className={`mt-2 transition-all delay-100 duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <p className="font-['Inter'] text-xs leading-5 text-white sm:text-sm">
              Create a business account, or sign in if you&apos;re already set
              up.
            </p>
          </div>

          {/* Buttons */}
          <div
            className={`mt-4 flex flex-col items-center gap-2.5 transition-all delay-200 duration-700 ease-out sm:flex-row ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            {/* Create Business Account */}
            <a
              href="/create-business-account"
              className="rounded-full bg-blue-600 px-5 py-2.5 font-['Inter'] text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:px-6 sm:py-3 sm:text-sm"
            >
              Create Business Account
            </a>

            {/* Business Sign In */}
            <a
              href="/business-sign-in"
              className="rounded-full border border-white/50 px-5 py-2.5 font-['Inter'] text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 sm:px-6 sm:py-3 sm:text-sm"
            >
              Business sign in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}