"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DESKTOP_PHOTOS = [
  {
    src: "/images/airports-served/arriving-terminal.webp",
    alt: "Airport terminal exterior",
    label: "Arriving at the terminal",
    gradient: "from-[rgba(13,19,33,0.1)] to-[rgba(102,102,102,0)]",
    badgeBg: "bg-[rgba(12,19,32,0.3)]",
  },
  {
    src: "/images/airports-served/getting-to-ride.webp",
    alt: "Rider getting into a car at pickup",
    label: "Getting to your ride",
    gradient: "from-[rgba(255,255,255,0)] to-[rgba(13,20,34,0.6)]",
    badgeBg: "bg-[rgba(12,19,32,0.6)]",
  },
];

const MOBILE_PHOTOS = [
  {
    src: "/images/airports-served/mobile-arriving-terminal.webp",
    alt: "Looking up at airport-district skyscrapers",
    label: "Arriving at the terminal",
    description:
      "General airport scene — not specific to any listed airport's status.",
  },
  {
    src: "/images/airports-served/mobile-getting-to-ride.webp",
    alt: "Vintage car parked at a city curb",
    label: "Getting to your ride",
    description:
      "Illustrative pickup moment — your actual pickup point comes from the Pickup Guide.",
  },
];

export function SupportingPhotosSection() {
  return (
    <section className="bg-white px-6 py-16 sm:px-12 lg:px-20 lg:py-20 xl:px-[140px]">
      {/* Mobile / tablet layout — distinct images, bottom caption panel */}
      <div className="mx-auto flex max-w-[1034px] flex-col gap-5 lg:hidden">
        {MOBILE_PHOTOS.map((photo, index) => (
          <ScrollReveal
            key={photo.label}
            delay={index * 0.1}
            className="relative h-[260px] w-full overflow-hidden rounded-[18px]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,18,32,0.78)] to-[55%] to-[rgba(11,18,32,0.05)]" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-[22px]">
              <span className="text-base font-bold font-heading text-white">
                {photo.label}
              </span>
              <p className="text-[12.5px] font-sans leading-[1.6] text-[#D7DCEA]">
                {photo.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Desktop layout */}
      <div className="mx-auto hidden max-w-[1034px] items-center justify-center gap-[35px] lg:flex">
        {DESKTOP_PHOTOS.map((photo, index) => (
          <ScrollReveal
            key={photo.label}
            delay={index * 0.1}
            className="relative h-[299px] w-[500px] overflow-hidden rounded-[18px]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-b ${photo.gradient}`}
            />
            <div className="absolute left-[15px] top-[15px]">
              <span
                className={`inline-flex h-[37px] items-center justify-center rounded-[10px] px-4 text-sm font-bold font-heading text-white ${photo.badgeBg}`}
              >
                {photo.label}
              </span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
