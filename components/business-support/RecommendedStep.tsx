"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function RecommendedStep() {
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
      className="w-full bg-white py-12 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            BASED ON WHAT YOU TOLD US
          </span>

          <h2 className="mt-3.5 text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10">
            Your recommended next step
          </h2>
        </div>

        {/* Recommendation Card */}
        <div
          className={`mt-8 overflow-hidden rounded-[20px] bg-[#172554] p-5 transition-all duration-700 sm:mt-10 sm:p-8 lg:p-11 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
            {/* Image */}
            <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[320px] lg:w-[436px]">
              <Image
                src="/images/business-support/recommended-step.png"
                alt="Recommended next step"
                fill
                sizes="(max-width: 1024px) 100vw, 436px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
              {/* Badge */}
              <div className="rounded-full bg-blue-400/20 px-3 py-1">
                <span className="text-xs font-bold uppercase leading-4 tracking-tight text-blue-300">
                  EXAMPLE OUTCOME
                </span>
              </div>

              {/* Heading */}
              <h3 className="pt-1.5 text-xl font-bold leading-7 text-white">
                Sign in to continue with your ride details
              </h3>

              {/* Description */}
              <p className="max-w-[460px] text-sm font-normal leading-5 text-neutral-300">
                Because this is about a specific booking, we can help fastest
                once you&apos;re signed in — your trip and organization context
                comes with you automatically.
              </p>

              {/* Guest Text */}
              <p className="pt-0.5 text-xs font-normal leading-5 text-gray-400">
                Not able to sign in?{" "}
                <a
                  href="#support-intake"
                  className="text-blue-400 underline underline-offset-2 transition-colors hover:text-blue-300"
                >
                  Continue as a guest instead.
                </a>
              </p>

              {/* Button */}
              <button
                type="button"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Business sign in
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}