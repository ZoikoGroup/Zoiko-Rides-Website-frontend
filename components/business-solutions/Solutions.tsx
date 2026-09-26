"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Solutions() {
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
      className={`overflow-hidden bg-[#101827] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_559px] lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">
            <p className="text-xs font-semibold leading-5 tracking-tight text-orange-400">
              BUSINESS / SOLUTIONS
            </p>

            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Solutions
            </h2>

            {/* Orange line */}
            <div className="my-5 h-1 w-24 bg-orange-400 transition-all duration-500 hover:w-28" />

            <p className="max-w-[500px] text-base leading-6 text-slate-300 sm:text-lg">
              Find the right setup for your team&apos;s travel. Start with the
              people you need to move, how rides are arranged, whether travel
              is planned, and what your organization needs to govern.
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="#setup"
                className="rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg inline-flex items-center justify-center"
              >
                Find your setup
              </Link>

              <Link
                href="/create-business-account"
                className="rounded-full border border-white/50 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#101827] inline-flex items-center justify-center"
              >
                Create Business Account
              </Link>
            </div>

            {/* SIGN IN */}
            <Link
              href="/business/sign-in"
              className="mt-5 inline-block rounded-full py-3.5 pr-2 text-left text-base font-semibold text-blue-500 transition-all duration-300 hover:translate-x-1 hover:text-blue-400"
            >
              Already using Zoiko for Business? Business sign in →
            </Link>
          </div>

          {/* RIGHT IMAGE */}
          <div className="group w-full overflow-hidden rounded-[20px]">
            <img
              src="/images/business-solutions/business-solutions.png"
              alt="Zoiko business solutions"
              className="h-auto min-h-[360px] w-full rounded-[20px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:min-h-[400px] lg:h-[478px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}