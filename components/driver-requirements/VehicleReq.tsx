"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const vehicles = [
  {
    title: "Car",
    description: "Sedan, hatchback, or SUV from recent model years",
    image: "/images/driver-requirements/car.png",
  },
  {
    title: "Bike",
    description: "Motorcycle or scooter with proper registration",
    image: "/images/driver-requirements/bike.png",
  },
  {
    title: "Auto Rickshaw",
    description: "Auto-rickshaw with valid permit and insurance",
    image: "/images/driver-requirements/auto.png",
  },
];

export default function VehicleReq() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".vehicle-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("translate-y-10", "opacity-0");
            entry.target.classList.add("translate-y-0", "opacity-100");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -70px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white font-['Space_Grotesk'] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-36"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-14">
        {/* LEFT CONTENT */}
        <div className="vehicle-reveal w-full translate-y-8 opacity-0 transition-all duration-700 ease-out lg:flex-1">
          <div className="flex w-full flex-col items-start">
            <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-[#102A43] sm:text-4xl sm:leading-10">
              Vehicle Requirements
            </h2>

            <p className="mt-4 text-sm font-normal leading-6 text-[#102A43] sm:text-base">
              Different vehicle types have different eligibility criteria. You
              can drive any of the vehicle types available in your market—as
              long as they meet our safety and operational standards.
            </p>

            <p className="mt-4 text-sm font-normal leading-7 text-[#627D98] sm:text-base">
              All vehicles must have valid registration, insurance, and pass
              our verification checks before you can start accepting trips.
            </p>
          </div>
        </div>

        {/* RIGHT VEHICLE CARDS */}
        <div className="flex w-full flex-col gap-5 lg:flex-1">
          {vehicles.map((vehicle, index) => (
            <Link
              key={vehicle.title}
              href="/vehicle-requirements"
              className="vehicle-reveal group relative block min-h-[128px] translate-y-10 overflow-hidden rounded-2xl bg-[#102A43] opacity-0 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.14)]"
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
            >
              {/* Background Image */}
              <img
                src={vehicle.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/40 transition-all duration-500 group-hover:bg-black/50" />

              {/* Vehicle Information */}
              <div className="relative flex min-h-[128px] w-full items-center justify-between gap-6 px-6 py-7 sm:px-8 sm:py-8">
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <h3 className="text-lg font-semibold leading-7 text-white">
                    {vehicle.title}
                  </h3>

                  <p className="text-xs font-normal leading-5 text-white/85 sm:text-sm">
                    {vehicle.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex shrink-0 items-center justify-center">
                  <span className="text-2xl font-normal leading-9 text-white transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}