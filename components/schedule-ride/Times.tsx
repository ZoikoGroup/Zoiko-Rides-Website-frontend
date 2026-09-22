"use client";

import { useEffect, useRef, useState } from "react";

export default function Times() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const days = [
    { label: "MON", date: "8", selected: false },
    { label: "TUE", date: "9", selected: false },
    { label: "THU", date: "10", selected: true },
    { label: "FRI", date: "11", selected: false },
    { label: "SAT", date: "12", selected: false },
    { label: "SUN", date: "13", selected: false },
  ];

  const timeSlots = [
    { time: "7:10 AM", status: "eligible" as const },
    { time: "7:40 AM", status: "eligible" as const },
    { time: "8:10 AM", status: "outside" as const },
    { time: "8:40 AM", status: "eligible" as const },
    { time: "9:10 AM", status: "ambiguous" as const },
    { time: "9:40 AM", status: "ambiguous" as const },
  ];

  const slotStyles = {
    eligible: "bg-[#e6f9f6] text-[#0f9d78]",
    outside: "bg-[#fff3d9] text-[#92660b]",
    ambiguous: "bg-[#f1f1ee] text-[#b3b5bd] line-through",
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f3f4f6] font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden border-b border-stone-200 bg-white lg:block">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 lg:px-16 xl:px-36">
          <div
            className={`grid items-center gap-10 transition-all duration-1000 ease-out lg:grid-cols-[413px_minmax(0,1fr)] lg:gap-20 xl:gap-24 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Image */}
            <div className="group w-full overflow-hidden rounded-2xl">
              <img
                src="/images/schedule-ride/times.png"
                alt="Available ride times"
                className="h-auto w-full rounded-2xl object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col">
              {/* Heading */}
              <h2 className="text-2xl font-bold leading-tight text-neutral-900 sm:text-3xl">
                What times are available to you
              </h2>

              {/* Description */}
              <p className="mt-5 max-w-[560px] text-base font-normal leading-6 text-gray-600">
                Selectable dates and times come from current policy for your
                pickup, destination, ride product and market capacity — not a
                fixed advance-booking window. Times are shown in the pickup&apos;s
                local time zone when it differs from your device.
              </p>

              {/* Note */}
              <div className="mt-5 flex items-start gap-2">
                <div className="relative mt-1 h-3.5 w-3.5 shrink-0">
                  <div className="absolute left-[1.75px] top-[1.75px] h-2.5 w-2.5 rounded-full border border-zinc-400" />
                  <div className="absolute left-[7px] top-[4px] h-1 w-px bg-zinc-400" />
                </div>

                <p className="text-xs font-normal leading-5 text-zinc-400">
                  Pickup time zone will be shown next to the time picker whenever
                  it differs from yours.
                </p>
              </div>

              {/* Legend */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold leading-5 text-blue-600 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                  ● Eligible times
                </span>

                <span className="rounded-full border border-stone-200 bg-stone-100 px-3 py-1.5 text-xs font-semibold leading-5 text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                  Outside policy
                </span>

                <span className="rounded-full border border-orange-200 bg-yellow-50 px-3 py-1.5 text-xs font-semibold leading-5 text-yellow-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                  Ambiguous (DST)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1911:719) ===== */}
      <div className="flex flex-col gap-5 px-5 pt-[54px] pb-20 lg:hidden">
        <div className="h-[182px] w-full overflow-hidden rounded-2xl">
          <img
            src="/images/schedule-ride/mobile-times-banner.jpg"
            alt="Available ride times"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#2457ff]">
            AVAILABLE TIMES
          </p>

          <div className="flex flex-col gap-1.5">
            <h2 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold text-[#1a1b24]">
              What times are available to you
            </h2>
            <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#565a66]">
              Selectable dates and times come from current policy for your
              pickup, destination, ride product and market capacity — not a
              fixed advance booking window. Times are shown in the
              pickup&apos;s local time zone when it differs from your device.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-3.5 gap-y-2 pt-1.5 pb-2">
            <span className="flex items-center gap-1.5 font-['Inter'] text-[11.5px] font-semibold text-[#565a66]">
              <span className="size-[9px] rounded-[4.5px] bg-[#0f9d78]" />
              Eligible times
            </span>
            <span className="flex items-center gap-1.5 font-['Inter'] text-[11.5px] font-semibold text-[#565a66]">
              <span className="size-[9px] rounded-[4.5px] bg-[#c9cad2]" />
              Outside policy
            </span>
            <span className="flex items-center gap-1.5 font-['Inter'] text-[11.5px] font-semibold text-[#565a66]">
              <span className="size-[9px] rounded-[4.5px] bg-[#92660b]" />
              Ambiguous (DST)
            </span>
          </div>

          <div className="flex items-start gap-2 rounded-[10px] bg-[#eef0fd] px-3 py-2.5">
            <img
              src="/images/schedule-ride/mobile-timezone-info-icon.svg"
              alt=""
              className="mt-0.5 size-3.5 shrink-0"
            />
            <p className="font-['Inter'] text-[11.5px] leading-[17.83px] text-[#1d3aa8]">
              Pickup time zone will be shown next to the time picker whenever
              it differs from yours.
            </p>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pt-1.5 pb-1">
            {days.map((day) => (
              <div
                key={day.label}
                className={`flex min-w-[56px] shrink-0 flex-col items-center gap-px rounded-xl border px-1.5 py-2.5 ${
                  day.selected
                    ? "border-[#2457ff] bg-[#2457ff]"
                    : "border-[rgba(18,19,28,0.1)] bg-white"
                }`}
              >
                <span
                  className={`font-['Inter'] text-[10px] font-bold ${
                    day.selected ? "text-white" : "text-[#565a66]"
                  }`}
                >
                  {day.label}
                </span>
                <span
                  className={`font-['Space_Grotesk'] text-base font-bold ${
                    day.selected ? "text-white" : "text-[#1a1b24]"
                  }`}
                >
                  {day.date}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1.5">
            {timeSlots.map((slot) => (
              <div
                key={slot.time}
                className={`flex items-center justify-center rounded-[10px] px-1 py-2.5 font-['Inter'] text-[12.5px] font-semibold ${slotStyles[slot.status]}`}
              >
                {slot.time}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}