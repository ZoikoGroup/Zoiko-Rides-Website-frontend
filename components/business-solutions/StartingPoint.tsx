"use client";

import { useEffect, useRef, useState } from "react";

export default function StartingPoint() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#100d21] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[640px] flex-col items-center gap-3.5 text-center">
        {/* Heading */}
        <div
          className={`w-full transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold leading-10 text-white sm:text-4xl">
            Found your starting point?
          </h2>
        </div>

        {/* Description */}
        <div
          className={`w-full transition-all delay-100 duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-sm font-normal leading-6 text-blue-200 sm:text-base">
            Create a business account, or sign in if you&apos;re already set
            up.
          </p>
        </div>

        {/* Buttons */}
        <div
          className={`flex w-full flex-col items-center justify-center gap-3.5 pt-4 transition-all delay-200 duration-700 ease-out sm:flex-row ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <a
            href="/create-business-account"
            className="w-full rounded-full bg-[#ff5a00] px-6 py-3.5 text-center text-sm font-semibold text-white outline outline-1 outline-transparent transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#e95000] hover:shadow-lg sm:w-auto sm:text-base"
          >
            Create Business Account
          </a>

          <a
            href="/business-sign-in"
            className="w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold text-white outline outline-1 outline-white/50 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:outline-white sm:w-auto sm:text-base"
          >
            Business sign in
          </a>
        </div>
      </div>
    </section>
  );
}