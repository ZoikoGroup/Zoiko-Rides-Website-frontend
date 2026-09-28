"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const rideOptions = [
  {
    name: "Standard",
    description: "Everyday ride, up to 4 people",
    seats: "4 seats",
    bags: "1 bag",
    pickup: "Estimated pickup: 4 min · updated 12s ago",
    price: "$0.00",
    quote: "Current quote · expires in 4:32",
    status: "● Live",
    statusClass: "bg-emerald-50 text-emerald-600",
    image: "/images/ride-options/standard1.png",
    selected: true,
  },
  {
    name: "Comfort",
    description: "Newer vehicles, extra legroom",
    seats: "4 seats",
    bags: "2 bags",
    pickup: "Estimated pickup: 6 min · updated 12s ago",
    price: "$0.00",
    quote: "Current quote · expires in 4:32",
    status: "● Live",
    statusClass: "bg-emerald-50 text-emerald-600",
    image: "/images/ride-options/comfort.png",
    selected: false,
  },
  {
    name: "XL",
    description: "Extra room for groups or luggage",
    seats: "6 seats",
    bags: "4 bags",
    pickup: "Pickup timing unavailable — refreshing",
    price: "— —",
    quote: "Refresh to see current price",
    status: "Stale — refreshing",
    statusClass: "bg-orange-100 text-yellow-600",
    image: "/images/ride-options/xl.png",
    selected: false,
  },
];

export default function CompareYourOptions() {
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
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="compare-options"
      ref={sectionRef}
      className="w-full font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-slate-50 py-16 sm:py-20 lg:block lg:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* HEADER */}
        <div
          className={`flex w-full flex-col items-center text-center transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
            COMPARE YOUR OPTIONS
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
            Options eligible for this trip
          </h2>

          <p
            className={`mt-3 max-w-[586px] text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Only ride products currently eligible for your pickup and
            destination are shown — aligned side by side so you can compare
            without rereading.
          </p>
        </div>

        {/* RIDE CARDS */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rideOptions.map((ride, index) => (
            <div
              key={ride.name}
              className={`group flex w-full flex-col overflow-hidden rounded-2xl bg-white transition-all duration-700 ease-out motion-reduce:transition-none ${
                ride.selected
                  ? "border border-blue-600 shadow-[0px_0px_0px_3px_rgba(238,242,255,1)]"
                  : "border border-slate-200"
              } ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              } hover:-translate-y-2 hover:shadow-xl`}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 140}ms`
                  : "0ms",
              }}
            >
              {/* IMAGE */}
              <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                <Image
                  src={ride.image}
                  alt={`${ride.name} ride`}
                  fill
                  priority={index === 0}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/5" />

                {/* STATUS */}
                <div
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 shadow-sm transition-transform duration-300 group-hover:scale-[1.03] ${ride.statusClass}`}
                >
                  <span className="text-xs font-semibold leading-4">
                    {ride.status}
                  </span>
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="flex flex-1 flex-col px-4 pb-5 pt-4">
                {/* NAME + DESCRIPTION */}
                <div>
                  <h3 className="text-xl font-semibold leading-8 text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
                    {ride.name}
                  </h3>

                  <p className="text-sm font-normal leading-5 text-slate-600">
                    {ride.description}
                  </p>
                </div>

                {/* SEATS / BAGS */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-1 text-xs font-semibold leading-4 text-slate-600 transition-colors duration-300 group-hover:border-slate-300">
                    {ride.seats}
                  </span>

                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-1 text-xs font-semibold leading-4 text-slate-600 transition-colors duration-300 group-hover:border-slate-300">
                    {ride.bags}
                  </span>
                </div>

                {/* PICKUP */}
                <p className="mt-3 text-xs font-normal leading-5 text-slate-600">
                  {ride.pickup}
                </p>

                {/* PRICE */}
                <div className="mt-3 border-t border-slate-200 pt-3">
                  <p
                    className={`text-xl font-bold leading-8 ${
                      ride.name === "XL"
                        ? "text-slate-600"
                        : "text-gray-900"
                    }`}
                  >
                    {ride.price}
                  </p>

                  <p className="text-xs font-normal leading-4 text-slate-600">
                    {ride.quote}
                  </p>
                </div>

                {/* BUTTONS */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {/* VIEW DETAILS */}
                  <button
                    type="button"
                    className="rounded-full border border-gray-900 px-3.5 py-2.5 text-sm font-semibold leading-5 text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white hover:shadow-md active:translate-y-0 active:scale-95 motion-reduce:transform-none"
                  >
                    View details
                  </button>

                  {/* ACTION */}
                  {ride.selected ? (
                    <button
                      type="button"
                      className="rounded-full bg-blue-600 px-3.5 py-2.5 text-sm font-semibold leading-5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 active:scale-95 motion-reduce:transform-none"
                    >
                      Selected
                    </button>
                  ) : ride.name === "XL" ? (
                    <button
                      type="button"
                      disabled
                      className="cursor-not-allowed rounded-full border border-gray-900 px-3.5 py-2.5 text-sm font-semibold leading-5 text-gray-900 opacity-40"
                    >
                      Refreshing…
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="rounded-full border border-gray-900 px-3.5 py-2.5 text-sm font-semibold leading-5 text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white hover:shadow-md active:translate-y-0 active:scale-95 motion-reduce:transform-none"
                    >
                      Select
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM NOTE */}
        <div
          className={`mt-6 flex items-start gap-2 transition-all delay-[750ms] duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-orange-500" />

          <p className="text-xs font-normal leading-4 text-slate-600">
            Card content shown is sample product data for design preview —
            actual price, pickup timing and availability are supplied live per
            trip.
          </p>
        </div>
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1926:1311) ===== */}
      <div className="flex flex-col gap-3.5 border-t border-[#eef0f6] bg-[#f5f4f1] py-20 lg:hidden">
        <div className="flex flex-col gap-3 px-5">
          <p className="font-['Inter'] text-[11px] font-bold text-[#2451ff]">
            COMPARE YOUR OPTIONS
          </p>
          <div className="flex flex-col gap-1.5">
            <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-[#0f1222]">
              Options eligible for this trip
            </h2>
            <p className="font-['Inter'] text-sm leading-[21.7px] text-[#5a6178]">
              Only ride products currently eligible for your pickup and
              destination are shown — aligned side by side so you can compare
              without rereading.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-3.5 gap-y-2 pt-1">
            <span className="flex items-center gap-1.5 font-['Inter'] text-[11.5px] font-semibold text-[#5a6178]">
              <span className="size-1.75 rounded-[3.5px] bg-[#12875a]" />
              Live
            </span>
            <span className="flex items-center gap-1.5 font-['Inter'] text-[11.5px] font-semibold text-[#5a6178]">
              <span className="size-1.75 rounded-[3.5px] bg-[#6b7280]" />
              Live — stale, refreshing
            </span>
          </div>
        </div>

        <div className="flex gap-3.5 overflow-x-auto px-5 py-1">
          {/* STANDARD */}
          <div className="flex w-[250px] shrink-0 flex-col overflow-hidden rounded-[14px] border-2 border-[#2451ff] bg-white shadow-[0px_0px_0px_3px_#eef2ff]">
            <div className="h-[100px] w-full overflow-hidden">
              <img
                src="/images/ride-options/mobile-standard.jpg"
                alt="Standard"
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2.5 p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-['Inter'] text-[14.5px] font-extrabold text-[#0f1222]">
                  Standard
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#e4f7ee] px-1.75 py-0.75">
                  <span className="size-1.5 rounded-[3px] bg-[#12875a]" />
                  <span className="font-['Inter'] text-[10px] font-bold text-[#12875a]">
                    Live
                  </span>
                </span>
              </div>
              <p className="-mt-1.5 font-['Inter'] text-xs text-[#8a90a3]">
                Everyday ride, up to 4 people
              </p>
              <div className="flex flex-col gap-0.5">
                <p className="font-['Inter'] text-xs text-[#0f1222]">
                  <span className="font-bold">4 seats</span>
                  <span className="text-[#5a6178]"> · 1 bag</span>
                </p>
                <p className="font-['Inter'] text-xs text-[#5a6178]">
                  {"Estimated pickup: "}
                  <span className="font-bold text-[#0f1222]">4 min</span>
                  {" · updated 12s ago"}
                </p>
              </div>
              <div className="border-t border-dashed border-[#e4e7f0] pt-2.5">
                <p className="font-['Inter'] text-lg font-extrabold text-[#0f1222]">
                  $0.00
                </p>
                <p className="font-['Inter'] text-[10.5px] text-[#8a90a3]">
                  Quote expires in 4:32
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-[9px] border border-[#e4e7f0] bg-[#efefef] py-2.25 font-['Inter'] text-xs font-bold text-[#5a6178]"
                >
                  View details
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-[9px] bg-[#12875a] py-2.25 font-['Inter'] text-xs font-bold text-white"
                >
                  Selected
                </button>
              </div>
            </div>
          </div>

          {/* COMFORT */}
          <div className="flex w-[250px] shrink-0 flex-col overflow-hidden rounded-[14px] border border-[#e4e7f0] bg-white">
            <div className="h-[100px] w-full overflow-hidden">
              <img
                src="/images/ride-options/mobile-comfort.jpg"
                alt="Comfort"
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2.5 p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-['Inter'] text-[14.5px] font-extrabold text-[#0f1222]">
                  Comfort
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#e4f7ee] px-1.75 py-0.75">
                  <span className="size-1.5 rounded-[3px] bg-[#12875a]" />
                  <span className="font-['Inter'] text-[10px] font-bold text-[#12875a]">
                    Live
                  </span>
                </span>
              </div>
              <p className="-mt-1.5 font-['Inter'] text-xs text-[#8a90a3]">
                Newer vehicles, extra legroom
              </p>
              <div className="flex flex-col gap-0.5">
                <p className="font-['Inter'] text-xs text-[#0f1222]">
                  <span className="font-bold">4 seats</span>
                  <span className="text-[#5a6178]"> · 2 bags</span>
                </p>
                <p className="font-['Inter'] text-xs text-[#5a6178]">
                  {"Estimated pickup: "}
                  <span className="font-bold text-[#0f1222]">6 min</span>
                  {" · updated 12s ago"}
                </p>
              </div>
              <div className="border-t border-dashed border-[#e4e7f0] pt-2.5">
                <p className="font-['Inter'] text-lg font-extrabold text-[#0f1222]">
                  $0.00
                </p>
                <p className="font-['Inter'] text-[10.5px] text-[#8a90a3]">
                  Quote expires in 4:32
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-[9px] border border-[#e4e7f0] bg-[#efefef] py-2.25 font-['Inter'] text-xs font-bold text-[#5a6178]"
                >
                  View details
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-[9px] bg-[#2451ff] py-2.25 font-['Inter'] text-xs font-bold text-white"
                >
                  Select
                </button>
              </div>
            </div>
          </div>

          {/* XL */}
          <div className="flex w-[250px] shrink-0 flex-col overflow-hidden rounded-[14px] border border-[#e4e7f0] bg-white">
            <div className="h-[100px] w-full overflow-hidden">
              <img
                src="/images/ride-options/mobile-xl.jpg"
                alt="XL"
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2.5 p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-['Inter'] text-[14.5px] font-extrabold text-[#0f1222]">
                  XL
                </span>
                <span className="rounded-full bg-[#f1f2f6] px-1.75 py-0.75 font-['Inter'] text-[10px] font-bold text-[#6b7280]">
                  Refreshing
                </span>
              </div>
              <p className="-mt-1.5 font-['Inter'] text-xs text-[#8a90a3]">
                Extra room for groups or luggage
              </p>
              <div className="flex flex-col gap-0.5">
                <p className="font-['Inter'] text-xs text-[#0f1222]">
                  <span className="font-bold">6 seats</span>
                  <span className="text-[#5a6178]"> · 4 bags</span>
                </p>
                <p className="font-['Inter'] text-xs leading-[normal] text-[#5a6178]">
                  Pickup timing unavailable — refreshing
                </p>
              </div>
              <div className="border-t border-dashed border-[#e4e7f0] pt-2.5">
                <p className="font-['Inter'] text-sm font-extrabold text-[#8a90a3]">
                  Refresh to see price
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-[9px] border border-[#e4e7f0] bg-[#efefef] py-2.25 font-['Inter'] text-xs font-bold text-[#5a6178]"
                >
                  View details
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-[9px] bg-[#6b7280]/60 py-2.25 font-['Inter'] text-xs font-bold text-white"
                >
                  Refreshing…
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="w-[350px] px-5 font-['Inter'] text-[11px] leading-[16.5px] text-[#8a90a3]">
          Card content shown is sample product data for design preview —
          actual price, pickup timing and availability are supplied live per
          trip.
        </p>
      </div>
    </section>
  );
}