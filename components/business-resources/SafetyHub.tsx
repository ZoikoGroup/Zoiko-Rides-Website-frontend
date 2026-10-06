"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert, Accessibility, Lock } from "lucide-react";

export default function SafetyHub() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#172554] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1152px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* CONTENT */}
        <div
          className={`
            flex flex-col gap-3.5
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-8 opacity-0"
            }
          `}
        >
          {/* Label */}
          <p className="font-['Inter'] text-xs font-semibold leading-5 tracking-tight text-[#A5B4FC]">
            SAFETY · ACCESSIBILITY · PRIVACY
          </p>

          {/* Heading */}
          <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-10">
            Given their own priority — not buried in search
          </h2>

          {/* Description */}
          <p className="max-w-[540px] pb-2.5 font-['Inter'] text-sm font-normal leading-6 text-[#BFDBFE] sm:text-base">
            These topics route to their dedicated, specialist-owned authority
            rather than general documentation.
          </p>

          {/* Immediate Safety Badge */}
          <div className="w-fit rounded-full bg-[#F97316] px-2.5 py-1">
            <span className="font-['Inter'] text-xs font-bold leading-4 text-white">
              Immediate safety
            </span>
          </div>

          {/* Safety */}
          <div className="mt-1.5 flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <ShieldAlert
                size={18}
                strokeWidth={1.8}
                className="shrink-0 text-white"
              />

              <h3 className="font-['Inter'] text-sm font-bold leading-5 text-white">
                Safety &amp; emergency
              </h3>
            </div>

            <p className="font-['Inter'] text-xs font-normal leading-5 text-[#BFDBFE]">
              Need help during a trip right now? Use the dedicated safety path
              — not resource search.
            </p>

            <Link
              href="/rider-safety"
              className="
                mt-1
                flex w-fit items-center gap-2
                rounded-full
                bg-white
                px-4 py-2.5
                font-['Inter']
                text-sm
                font-bold
                leading-5
                text-[#172554]
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-[#F8FAFC]
                hover:shadow-[0_8px_20px_rgba(255,255,255,0.15)]
              "
            >
              Go to safety path
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          </div>

          {/* Accessibility + Privacy */}
          <div className="mt-2 grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">

            {/* Accessibility */}
            <Link
              href="/accessibility"
              className="
                group
                block
                rounded-xl
                border border-white/10
                p-4
                transition-all duration-300
                hover:-translate-y-1
                hover:border-white/20
                hover:bg-white/5
              "
            >
              <div className="flex items-center gap-2">
                <Accessibility
                  size={18}
                  strokeWidth={1.8}
                  className="text-white"
                />

                <h3 className="font-['Inter'] text-sm font-bold leading-5 text-white">
                  Accessibility guidance
                </h3>
              </div>

              <p className="mt-1.5 font-['Inter'] text-xs font-normal leading-5 text-[#BFDBFE]">
                Requirement-based guidance for booking accessible rides for
                your team.
              </p>
            </Link>

            {/* Privacy */}
            <Link
              href="/privacy-policy"
              className="
                group
                block
                rounded-xl
                border border-white/10
                p-4
                transition-all duration-300
                hover:-translate-y-1
                hover:border-white/20
                hover:bg-white/5
              "
            >
              <div className="flex items-center gap-2">
                <Lock
                  size={18}
                  strokeWidth={1.8}
                  className="text-white"
                />

                <h3 className="font-['Inter'] text-sm font-bold leading-5 text-white">
                  Privacy
                </h3>
              </div>

              <p className="mt-1.5 font-['Inter'] text-xs font-normal leading-5 text-[#BFDBFE]">
                Data questions route to the current privacy authority, kept
                separate from docs.
              </p>
            </Link>
          </div>
        </div>

        {/* IMAGE */}
        <div
          className={`
            relative
            h-[280px]
            w-full
            overflow-hidden
            rounded-2xl
            transition-all duration-700 ease-out
            sm:h-[360px]
            lg:h-[320px]
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: "200ms",
          }}
        >
          <Image
            src="/images/business-resources/safety-hub.png"
            alt="Safety, accessibility and privacy"
            fill
            sizes="
              (max-width: 1023px) 100vw,
              50vw
            "
            className="
              object-cover
              transition-transform duration-700 ease-out
              hover:scale-105
            "
          />
        </div>
      </div>
    </section>
  );
}