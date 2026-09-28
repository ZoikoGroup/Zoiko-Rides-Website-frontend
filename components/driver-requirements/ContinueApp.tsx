"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function ContinueApp() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
        } else {
          section.classList.remove("is-visible");
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        group
        relative
        w-full
        overflow-hidden
        bg-[#F5F7FA]
        font-['Space_Grotesk']
        px-4
        py-16
        sm:px-6
        sm:py-20
        lg:px-8
      "
    >
      {/* Subtle background glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[300px]
          w-[300px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#245DFF]/5
          blur-3xl
          opacity-0
          transition-all
          duration-1000
          group-[.is-visible]:scale-125
          group-[.is-visible]:opacity-100
        "
      />

      <div
        className="
          relative
          mx-auto
          flex
          w-full
          max-w-[529px]
          flex-col
          items-center
          text-center
        "
      >
        {/* Heading */}
        <h2
          className="
            translate-y-8
            text-lg
            font-bold
            leading-7
            tracking-[-0.01em]
            text-[#102A43]
            opacity-0
            transition-all
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          Already started your application?
        </h2>

        {/* Description */}
        <p
          className="
            mt-3
            translate-y-8
            text-sm
            font-normal
            leading-6
            text-[#102A43]
            opacity-0
            transition-all
            delay-150
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            sm:text-base
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          No need to start over. You can log in to your account and pick up
          right where you left off. Your progress is saved automatically.
        </p>

        {/* Buttons */}
        <div
          className="
            mt-8
            flex
            w-full
            translate-y-8
            flex-col
            items-stretch
            justify-center
            gap-3
            opacity-0
            transition-all
            delay-300
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            sm:flex-row
            sm:items-center
            sm:gap-4
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          {/* Driver Sign In */}
          <Link
            href="/driver-resources-account"
            className="
              relative
              inline-flex
              w-full
              items-center
              justify-center
              overflow-hidden
              rounded-2xl
              bg-[#245DFF]
              px-8
              py-4
              text-base
              font-bold
              leading-6
              text-white
              shadow-[0_12px_24px_rgba(36,93,255,0.15)]
              transition-all
              duration-300
              ease-out
              hover:-translate-y-1
              hover:scale-[1.02]
              hover:shadow-[0_18px_35px_rgba(36,93,255,0.28)]
              active:translate-y-0
              active:scale-[0.98]
              sm:w-auto
            "
          >
            {/* Shine animation */}
            <span
              className="
                pointer-events-none
                absolute
                inset-y-0
                -left-[100%]
                w-1/2
                skew-x-[-20deg]
                bg-white/20
                transition-all
                duration-700
                ease-out
                group-hover:left-[130%]
              "
            />

            <span className="relative z-10">
              Driver Sign In
            </span>
          </Link>

          {/* Continue Application */}
          <Link
            href="/drive-application"
            className="
              relative
              inline-flex
              w-full
              items-center
              justify-center
              overflow-hidden
              rounded-2xl
              border-2
              border-[#245DFF]
              bg-white
              px-8
              py-4
              text-base
              font-bold
              leading-6
              text-[#245DFF]
              transition-all
              duration-300
              ease-out
              hover:-translate-y-1
              hover:scale-[1.02]
              hover:bg-[#245DFF]
              hover:text-white
              hover:shadow-[0_16px_30px_rgba(36,93,255,0.20)]
              active:translate-y-0
              active:scale-[0.98]
              sm:w-auto
            "
          >
            <span
              className="
                pointer-events-none
                absolute
                inset-0
                -translate-x-full
                bg-gradient-to-r
                from-transparent
                via-white/20
                to-transparent
                transition-transform
                duration-700
                ease-out
                group-hover:translate-x-full
              "
            />

            <span className="relative z-10">
              Continue Application
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}