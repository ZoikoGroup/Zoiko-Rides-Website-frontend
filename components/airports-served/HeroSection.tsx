"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-[70px] xl:px-[140px]">
      {/* Background layers */}
      <div className="absolute inset-0">
        <Image
          src="/images/airports-served/hero-bg.webp"
          alt=""
          fill
          priority
          className="object-cover opacity-20"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(100.58deg, rgba(11,18,32,0.97) 46%, rgba(11,18,32,0.68) 100%)",
          }}
        />
        <div className="absolute inset-0 hidden opacity-10 lg:block">
          <Image
            src="/images/airports-served/hero-glow.webp"
            alt=""
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto flex max-w-[1160px] flex-col items-start lg:items-center">
        <ScrollReveal className="flex w-full flex-col items-start lg:items-center">
          <p className="text-left text-[13px] font-semibold font-heading tracking-[0.26px] text-[#8FA7FF] lg:text-center">
            SCHEDULE &amp; AIRPORTS
          </p>

          <h1 className="mt-3.5 w-full text-left text-4xl font-bold font-heading leading-[1.14] tracking-[-0.88px] text-white sm:text-5xl lg:max-w-none lg:text-center lg:text-[44px]">
            Airports served
            <span className="lg:hidden">.</span>
          </h1>

          <p className="mt-3.5 max-w-[840px] text-left text-sm font-sans leading-[1.6] text-[#B7BFD4] sm:text-base lg:text-center lg:text-[16.5px]">
            Search the published directory to check whether Zoiko Rides
            airport service is currently available within the listed scope
            for your airport.
          </p>

          {/* Search card */}
          <div
            onClick={() => {
              const el = document.getElementById("find-airport");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
                const input = el.querySelector("input");
                if (input) input.focus();
              }
            }}
            className="mt-6 flex w-full max-w-[938px] cursor-pointer flex-row items-center gap-3 rounded-[14px] bg-white p-4 shadow-[0_20px_22px_rgba(0,0,0,0.35)] transition-all hover:ring-2 hover:ring-[#2F5BFF]/30"
          >
            <span className="shrink-0 text-[15.5px] leading-[1.6]" aria-hidden>
              🔍
            </span>

            <div className="min-w-0 flex-1 text-[15px] font-sans leading-normal text-[#757575]">
              Search by airport name, city or code
            </div>

            <button
              type="button"
              className="shrink-0 rounded-full bg-[#2F5BFF] px-[18px] py-2.5 text-center text-sm font-semibold font-heading text-white transition-colors hover:bg-[#2449d6]"
            >
              Check airport
            </button>
          </div>

          <p className="mt-4 max-w-[560px] text-left text-xs font-sans leading-[1.6] text-[#8FA7FF] lg:text-center">
            ⓘ Listed availability isn&apos;t a guarantee of live driver
            supply, a fixed price, every product, or pickup at every terminal
            or zone.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
