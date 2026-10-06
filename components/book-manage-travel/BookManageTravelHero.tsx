"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, Check, ShieldAlert } from "lucide-react";

interface BookManageTravelHeroProps {
  onFindClick?: () => void;
}

export default function BookManageTravelHero({
  onFindClick,
}: BookManageTravelHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleScrollToJourney = () => {
    if (onFindClick) {
      onFindClick();
    } else {
      const target = document.getElementById("browse-by-journey");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full overflow-hidden bg-white px-5 py-14 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-16 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-tight text-[#0B1528] sm:text-5xl lg:text-[52px] lg:leading-[56px]">
              Book &amp; manage travel
            </h1>

            <p className="mt-4 max-w-[500px] font-['Inter'] text-base font-normal leading-7 text-[#334155] sm:text-lg">
              Book rides for employees, manage in-progress trips and handle
              changes.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleScrollToJourney}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 font-['Inter'] text-base font-semibold leading-4 text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-md active:scale-95"
              >
                Find what you need
              </button>

              <Link
                href="/create-business-account"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-6 py-3.5 font-['Inter'] text-base font-semibold leading-4 text-[#0B1528] shadow-sm transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 active:scale-95"
              >
                Book a business ride
              </Link>
            </div>

            {/* Info note banner */}
            <div className="mt-8 flex max-w-[520px] items-start gap-3 border-t border-gray-200 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-[#2563EB]">
                <Info className="h-5 w-5" strokeWidth={2} />
              </div>
              <p className="font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                Guidance explains what to do. Live booking and trip actions open
                the appropriate signed-in Zoiko Rides workflow.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Image with Floating Journey Tracker */}
          <div className="relative w-full">
            <div className="relative h-[380px] w-full overflow-hidden rounded-3xl shadow-md sm:h-[470px]">
              <Image
                src="/images/book-manage-travel/image (2).png"
                alt="Book and manage business travel"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />

              {/* Floating Card: A business ride, start to finish */}
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-4 shadow-[0px_14px_40px_0px_rgba(18,19,28,0.18)] sm:inset-x-5 sm:bottom-5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                    A business ride, start to finish
                  </span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-['Inter'] text-xs font-semibold text-gray-500">
                    Illustration
                  </span>
                </div>

                {/* Progress Steps Timeline */}
                <div className="relative mt-4 flex items-center justify-between">
                  {/* Connecting Line */}
                  <div className="absolute left-[12%] right-[12%] top-2.5 h-0.5 bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-orange-300" />

                  {/* Step 1: Booked */}
                  <div className="relative z-10 flex flex-1 flex-col items-center">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#2563EB] bg-[#2563EB]">
                      <Check className="h-3 w-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="mt-2 text-center font-['Inter'] text-xs font-semibold text-[#0B1528]">
                      Booked
                    </span>
                  </div>

                  {/* Step 2: Upcoming */}
                  <div className="relative z-10 flex flex-1 flex-col items-center">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#2563EB] bg-[#2563EB]">
                      <Check className="h-3 w-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="mt-2 text-center font-['Inter'] text-xs font-semibold text-[#0B1528]">
                      Upcoming
                    </span>
                  </div>

                  {/* Step 3: In progress (Active) */}
                  <div className="relative z-10 flex flex-1 flex-col items-center">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-[5px] border-[#2563EB] bg-white shadow-sm ring-2 ring-blue-200">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    </div>
                    <span className="mt-1.5 text-center font-['Inter'] text-xs font-bold text-[#2563EB]">
                      In progress
                    </span>
                  </div>

                  {/* Step 4: Completed */}
                  <div className="relative z-10 flex flex-1 flex-col items-center">
                    <div className="h-5 w-5 rounded-full border-2 border-gray-300 bg-white" />
                    <span className="mt-2 text-center font-['Inter'] text-xs font-medium text-gray-400">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
