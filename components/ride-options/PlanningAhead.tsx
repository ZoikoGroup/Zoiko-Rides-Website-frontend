"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const planningOptions = [
  {
    title: "Booking ahead of time",
    description:
      "Set a pickup time in advance for flights, meetings, or anything you'd rather not leave to chance. Eligible options and pricing are confirmed when you schedule.",
    button: "Schedule a ride",
    href: "/schedule-ride",
    image: "/images/ride-options/schedule-ride.png",
  },
  {
    title: "Picked up at the airport",
    description:
      "Airport pickup, drop-off zones and terminal rules follow your airport's own requirements — set up your details there rather than here.",
    button: "Airport rides",
    href: "/airport-rides",
    image: "/images/ride-options/airport-ride.png",
  },
];

export default function PlanningAhead() {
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
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-slate-50 py-16 sm:py-20 lg:block lg:py-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* HEADER */}
        <div
          className={`flex w-full flex-col items-center gap-3 text-center transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-3.5">
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              PLANNING AHEAD
            </p>

            <h2 className="text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
              Not ready to ride right now?
            </h2>
          </div>

          <p
            className={`max-w-[680px] text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            If your trip isn&apos;t right now, route it to the flow built for it
            — we don&apos;t reuse an on-demand quote as scheduled pricing.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
          {planningOptions.map((item, index) => (
            <div
              key={item.title}
              className={`group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-700 ease-out motion-reduce:transition-none sm:p-6 ${
                index === 0
                  ? isVisible
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-12 opacity-0"
                  : isVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-12 opacity-0"
              } hover:-translate-y-2 hover:border-slate-300 hover:shadow-xl`}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 150}ms`
                  : "0ms",
              }}
            >
              {/* IMAGE */}
              <div className="relative h-56 w-full overflow-hidden rounded-[10px] bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/5" />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col items-start gap-3 pt-5">
                <h3 className="text-base font-semibold leading-6 text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
                  {item.title}
                </h3>

                <p className="text-sm font-normal leading-5 text-slate-600">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-1 rounded-full border border-gray-900 px-5 py-2.5 text-sm font-semibold leading-5 text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white hover:shadow-md active:translate-y-0 active:scale-95 motion-reduce:transform-none"
                >
                  {item.button}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1926:1627) ===== */}
      <div className="flex flex-col gap-3 border-t border-[#eef0f6] px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold text-[#2451ff]">
          PLANNING AHEAD
        </p>

        <div className="flex flex-col gap-1.75">
          <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-[#0f1222]">
            Not ready to ride right now?
          </h2>
          <p className="font-['Inter'] text-sm leading-[21.7px] text-[#5a6178]">
            If your trip isn&apos;t right now, route it to the flow built for
            it — we don&apos;t reuse an on-demand quote as scheduled pricing.
          </p>
        </div>

        <div className="rounded-[20px] border border-[#e4e7f0] bg-white">
          <div className="h-[140px] w-full overflow-hidden rounded-t-[20px]">
            <img
              src="/images/ride-options/mobile-schedule-ahead.jpg"
              alt="Booking ahead of time"
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1.5 p-4">
            <p className="font-['Inter'] text-[15px] font-extrabold text-[#0f1222]">
              Booking ahead of time
            </p>
            <p className="pb-1.5 font-['Inter'] text-[12.5px] leading-[18.75px] text-[#5a6178]">
              Set a pickup time in advance for flights, meetings, or anything
              you&apos;d rather not leave to chance. Eligible options and
              pricing are confirmed when you schedule.
            </p>
            <Link
              href="/schedule-ride"
              className="w-full rounded-xl border border-[#2451ff] p-3 text-center font-['Inter'] text-sm font-bold text-[#2451ff]"
            >
              Schedule a ride
            </Link>
          </div>
        </div>

        <div className="rounded-[20px] border border-[#e4e7f0] bg-white">
          <div className="h-[140px] w-full overflow-hidden rounded-t-[20px]">
            <img
              src="/images/ride-options/mobile-airport-ahead.jpg"
              alt="Picked up at the airport"
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1.5 p-4">
            <p className="font-['Inter'] text-[15px] font-extrabold text-[#0f1222]">
              Picked up at the airport
            </p>
            <p className="pb-1.5 font-['Inter'] text-[12.5px] leading-[18.75px] text-[#5a6178]">
              Airport pickup, drop-off zones and terminal rules follow your
              airport&apos;s own requirements — set up your details there
              rather than here.
            </p>
            <Link
              href="/airport-rides"
              className="w-full rounded-xl border border-[#2451ff] p-3 text-center font-['Inter'] text-sm font-bold text-[#2451ff]"
            >
              Airport rides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}