"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  {
    number: "✓",
    title: "Scheduling requested",
    description:
      "Your trip, time and ride option are recorded against a confirmed quote.",
    note: "Next: capacity for your pickup window is evaluated.",
    completed: true,
  },
  {
    number: "✓",
    title: "Booking confirmed",
    description:
      "Your scheduled ride reference is issued. This does not yet guarantee a car is held.",
    tag: "Can be changed or cancelled",
    completed: true,
  },
  {
    number: "3",
    title: "Capacity being evaluated",
    description:
      "We check whether supply is expected to be available for your pickup window.",
  },
  {
    number: "4",
    title: "Capacity protected",
    description:
      "Supply is provisionally held for your pickup window as the time approaches.",
  },
  {
    number: "5",
    title: "Driver preassigned",
    description:
      "A likely driver is identified. Identity isn't shown until it's confirmed.",
  },
  {
    number: "6",
    title: "Driver confirmed → en route",
    description:
      "Driver and vehicle details appear only once this stage is reached, and are cleared if reassignment occurs.",
    note: "View and manage this ride any time from Upcoming rides.",
  },
];

export default function Meaning() {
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="meaning"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-transparent font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden lg:block">
        {/* BACKGROUND IMAGE */}
        <img
          src="/images/schedule-ride/bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-100"
        />

        {/* CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24 xl:px-24">

          {/* Header */}
          <div
            className={`w-full max-w-[700px] text-center transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-tight text-indigo-300">
              WHAT &quot;SCHEDULED&quot; MEANS
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-10 text-white sm:text-4xl">
              Booked, and what happens after
            </h2>

            <p className="mt-3 text-base font-normal leading-6 text-white/80">
              Booking confirmation is one step. Capacity, supply and your driver
              are confirmed separately as your pickup time gets closer — we show
              each stage plainly.
            </p>
          </div>

          {/* Timeline */}
          <div className="mt-14 w-full max-w-[720px]">
            {stages.map((stage, index) => (
              <div
                key={stage.title}
                className={`relative flex gap-5 transition-all duration-700 ease-out ${
                  visible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                }`}
                style={{
                  transitionDelay: visible
                    ? `${index * 120}ms`
                    : "0ms",
                }}
              >
                {/* Connector */}
                {index < stages.length - 1 && (
                  <div className="absolute left-[17px] top-[38px] h-[calc(100%-20px)] w-0.5 bg-white/20" />
                )}

                {/* Number */}
                <div
                  className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl outline outline-2 outline-offset-[-2px] transition-all duration-300 hover:scale-110 ${
                    stage.completed
                      ? "bg-blue-600 outline-blue-600"
                      : "bg-black/30 outline-white/25 backdrop-blur-sm"
                  }`}
                >
                  <span
                    className={`text-xs font-bold leading-5 ${
                      stage.completed
                        ? "text-white"
                        : "text-white/70"
                    }`}
                  >
                    {stage.number}
                  </span>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1 pb-9">
                  <h3 className="text-base font-bold leading-5 text-white">
                    {stage.title}
                  </h3>

                  <p className="mt-1 text-sm font-normal leading-5 text-white/75">
                    {stage.description}
                  </p>

                  {stage.tag && (
                    <span className="mt-2 inline-flex rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold leading-4 text-white/75 backdrop-blur-sm transition-all duration-300 hover:bg-white/15">
                      {stage.tag}
                    </span>
                  )}

                  {stage.note && (
                    <p className="mt-1 text-xs font-normal leading-5 text-white/55">
                      {stage.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className={`mt-2 transition-all delay-700 duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <button
              type="button"
              className="rounded-full border border-white/50 px-6 py-3.5 text-base font-bold leading-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 hover:shadow-lg active:translate-y-0"
            >
              View upcoming ride
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1911:977) ===== */}
      <div className="relative overflow-hidden bg-[#12131c] px-5 py-20 lg:hidden">
        <img
          src="/images/schedule-ride/mobile-meaning-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-10"
        />

        <div className="relative flex flex-col gap-3">
          <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#7d94ff]">
            WHAT SCHEDULED MEANS
          </p>

          <div className="flex flex-col gap-1.5">
            <h2 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold text-white">
              Booked, and what happens after
            </h2>
            <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#a7a9b8]">
              Booking confirmation is one step. Capacity, supply and your
              driver are confirmed separately as your pickup time gets
              closer — we show each stage plainly.
            </p>
          </div>

          <div className="flex flex-col pt-4">
            {stages.map((stage, index) => (
              <div key={stage.title} className="flex gap-3.5">
                <div className="flex flex-col items-center self-stretch">
                  <div
                    className={`flex size-7 shrink-0 items-center justify-center rounded-[14px] ${
                      stage.completed
                        ? "bg-[#2458fa]"
                        : "border border-[rgba(255,255,255,0.12)] bg-[#1b1d2b]"
                    }`}
                  >
                    {stage.completed ? (
                      <img
                        src="/images/schedule-ride/mobile-checkmark-icon.svg"
                        alt=""
                        className="size-[13px]"
                      />
                    ) : (
                      <span className="font-['Inter'] text-xs font-bold text-[#a7a9b8]">
                        {stage.number}
                      </span>
                    )}
                  </div>
                  {index < stages.length - 1 && (
                    <div className="my-1 w-0.5 flex-1 bg-[rgba(255,255,255,0.12)]" />
                  )}
                </div>
                <div className="flex flex-col gap-0.5 pb-[22px]">
                  <h3 className="font-['Space_Grotesk'] text-[14.5px] font-bold text-white">
                    {stage.title}
                  </h3>
                  <p className="font-['Inter'] text-xs leading-[18.6px] text-[#a7a9b8]">
                    {stage.description}
                  </p>
                  {stage.tag && (
                    <span className="mt-0.5 font-['Inter'] text-[11px] font-semibold text-[#7d94ff]">
                      {stage.tag}
                    </span>
                  )}
                  {stage.note && (
                    <p className="font-['Inter'] text-xs leading-[18.6px] text-[#a7a9b8]">
                      {stage.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="w-full rounded-full border border-[rgba(255,255,255,0.5)] p-[15px] text-center font-['Inter'] text-[15px] font-bold text-white"
          >
            View upcoming ride
          </button>
        </div>
      </div>
    </section>
  );
}