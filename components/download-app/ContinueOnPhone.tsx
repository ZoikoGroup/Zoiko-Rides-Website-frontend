"use client";

import { Link } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function ContinueOnPhone() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] items-center justify-center px-6 sm:px-10 lg:px-20 xl:px-36">

        {/* CTA Banner */}
        <div
          className={`relative flex h-[260px] w-full max-w-[1094px] items-center justify-center overflow-hidden rounded-[20px] transition-all duration-700 ease-out sm:h-[300px] lg:h-[335px] motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src="/images/download-app/background.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1094px"
            className="object-cover"
          />

          {/* Content */}
          <div className="relative z-10 flex w-full max-w-[640px] flex-col items-center gap-3.5 px-6 text-center sm:px-10">

            {/* Heading */}
            <div className="flex w-full flex-col items-center">
              <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-white sm:text-4xl">
                Continue on your phone
              </h2>
            </div>

            {/* Description */}
            <div className="flex w-full flex-col items-center">
              <p className="font-['Space_Grotesk'] text-sm font-normal leading-6 text-gray-300 sm:text-base">
                Or stay right here on the web — Get a ride works either way.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex w-full flex-wrap items-center justify-center gap-3.5 pt-4">

              {/* Choose Platform */}
              <a href="#choose-your-platform">
              <button
                type="button"
                className="rounded-[999px] bg-blue-600 px-6 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white outline outline-1 outline-offset-[-1px] outline-black/0 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:text-base"
              >
                Choose your platform
              </button></a>

              {/* Get a Ride */}
              <a href="/get-a-ride">
              <button
                type="button"
                className="rounded-[999px] px-6 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white outline outline-1 outline-offset-[-1px] outline-white/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:outline-white sm:text-base"
              >
                Get a ride
              </button></a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}