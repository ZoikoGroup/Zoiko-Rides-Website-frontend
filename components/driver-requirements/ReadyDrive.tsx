"use client";

import { useEffect, useRef } from "react";

export default function ReadyDrive() {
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
        threshold: 0.15,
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
        bg-[#102A43]
        px-4
        pt-16
        pb-20
        sm:px-6
        sm:pt-20
        sm:pb-28
        lg:px-8
        lg:pt-20
        lg:pb-32
      "
    >
      {/* Background glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[420px]
          w-[420px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#245DFF]/10
          blur-3xl
          opacity-0
          scale-75
          transition-all
          duration-1000
          ease-out
          group-[.is-visible]:scale-110
          group-[.is-visible]:opacity-100
        "
      />

      {/* Decorative glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-72
          w-72
          rounded-full
          bg-[#245DFF]/10
          blur-3xl
          opacity-0
          transition-opacity
          duration-1000
          group-[.is-visible]:opacity-100
        "
      />

      <div
        className="
          relative
          mx-auto
          flex
          w-full
          max-w-[1168px]
          flex-col
          items-center
          gap-4
        "
      >
        {/* Heading */}
        <div
          className="
            translate-y-10
            opacity-0
            transition-all
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          <h2
            className="
              text-center
              text-3xl
              font-bold
              leading-tight
              tracking-[-0.02em]
              text-white
              sm:text-4xl
              sm:leading-[51px]
            "
          >
            Ready to start driving with Zoiko Rides?
          </h2>
        </div>

        {/* Description */}
        <div
          className="
            w-full
            max-w-[600px]
            translate-y-10
            opacity-0
            transition-all
            delay-150
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          <p
            className="
              text-center
              text-sm
              font-normal
              leading-6
              text-white/85
              sm:text-base
              sm:leading-7
            "
          >
            Check requirements for your market and begin your application
            today. Join thousands of drivers earning flexible income on their
            own schedule.
          </p>
        </div>

        {/* Buttons */}
        <div
          className="
            flex
            w-full
            translate-y-10
            flex-col
            items-stretch
            justify-center
            gap-3
            pt-4
            opacity-0
            transition-all
            delay-300
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            sm:w-auto
            sm:flex-row
            sm:items-center
            sm:gap-4
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          {/* Check Requirements */}
          <button
            type="button"
            className="
              group/primary
              relative
              w-full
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
              hover:shadow-[0_18px_35px_rgba(36,93,255,0.3)]
              active:translate-y-0
              active:scale-[0.98]
              sm:w-auto
            "
          >
            {/* Shine */}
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
                group-hover/primary:left-[130%]
              "
            />

            <span className="relative z-10">
              Check Requirements
            </span>
          </button>

          {/* Start Driving */}
          <button
            type="button"
            className="
              group/secondary
              relative
              w-full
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
              hover:shadow-[0_16px_30px_rgba(36,93,255,0.25)]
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
                group-hover/secondary:translate-x-full
              "
            />

            <span className="relative z-10">
              Start Driving
            </span>
          </button>
        </div>

        {/* Sign In */}
        <div
          className="
            translate-y-8
            pt-2
            opacity-0
            transition-all
            delay-500
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          <button
            type="button"
            className="
              group/signin
              text-center
              text-sm
              font-medium
              leading-7
              text-white
              transition-all
              duration-300
              hover:text-white/75
            "
          >
            <span
              className="
                relative
                after:absolute
                after:bottom-0
                after:left-0
                after:h-px
                after:w-0
                after:bg-white
                after:transition-all
                after:duration-300
                group-hover/signin:after:w-full
              "
            >
              Already have an account? Driver Sign In →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}