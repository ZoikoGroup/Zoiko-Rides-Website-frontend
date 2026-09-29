"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

type RelatedDestination = {
  title: string;
  href: string;
  image: string;
  isCurrent?: boolean;
  /** Wider card spanning 2 grid columns on the lg breakpoint. */
  wide?: boolean;
  /** Figma applies a custom manual pan/zoom to this fill instead of a centered cover crop. */
  imageCrop?: { height: string; top: string };
  /** Mobile-only numbered-list description (Figma's "Where We Ride Navigation" mobile layout). */
  mobileDescription: string;
};

const relatedDestinations: RelatedDestination[] = [
  {
    title: "Launch Market",
    href: "/where-we-ride-launch-market",
    image: "/images/where-we-ride-coverage-area/related-launch-market.jpg",
    isCurrent: true,
    wide: true,
    imageCrop: { height: "249.13%", top: "-134.83%" },
    mobileDescription: "Our primary service area with full coverage and support.",
  },
  {
    title: "Coverage Area",
    href: "/where-we-ride-coverage-area",
    image: "/images/where-we-ride-coverage-area/related-coverage-area.jpg",
    mobileDescription: "You are here",
  },
  {
    title: "Airports",
    href: "/airports-served",
    image: "/images/where-we-ride-coverage-area/related-airports.jpg",
    mobileDescription: "Special service rules and procedures for airport rides.",
  },
  {
    title: "Ride Locally",
    href: "/get-a-ride",
    image: "/images/where-we-ride-coverage-area/related-ride-locally.jpg",
    mobileDescription: "Discover local recommendations and rider favorites.",
  },
  {
    title: "Drive Locally",
    href: "/start-driving",
    image: "/images/where-we-ride-coverage-area/related-drive-locally.jpg",
    mobileDescription: "Driver opportunities and earning potential in your area.",
  },
  {
    title: "Join Waitlist",
    href: "/where-we-ride/join-waitlist",
    image: "/images/where-we-ride-coverage-area/related-join-waitlist.jpg",
    mobileDescription: "Request early access when we expand to new areas.",
  },
];

export default function RelatedDestinationsSection() {
  return (
    <section id="related-destinations" className="w-full bg-[#fbfcff] py-14 sm:py-16 lg:py-20">
      {/* Mobile: numbered text-card list (Figma's "Where We Ride Navigation" mobile layout) */}
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-8 px-6 lg:hidden">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29]">
            More in Where We Ride
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Explore other service areas and features.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6">
          {relatedDestinations.map((dest, idx) => (
            <Link
              key={dest.title}
              href={dest.href}
              className="flex w-full flex-col gap-2 rounded-xl border-2 border-[#d1d3d8] bg-white p-6"
            >
              <span className="font-['Space_Grotesk'] text-base font-bold leading-[25.6px] text-[#1a1d29]">
                {idx + 1}. {dest.title}
              </span>
              <span className="font-['Inter'] text-[13px] leading-[20.8px] text-[#666]">
                {dest.mobileDescription}
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* Desktop: photo card grid */}
      <ScrollReveal className="mx-auto hidden w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:flex lg:px-[140px]">
        <h2 className="w-full text-center font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl md:text-[40px] md:leading-[40px]">
          More in Where We Ride
        </h2>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedDestinations.map(({ title, href, image, isCurrent, wide, imageCrop }) => (
            <Link
              key={title}
              href={href}
              className={`group relative flex h-[256px] items-end overflow-hidden rounded-xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] ${
                wide ? "lg:col-span-2" : ""
              }`}
            >
              {imageCrop ? (
                <div className="absolute inset-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={`${title} — Where We Ride`}
                    className="absolute left-0 w-full max-w-none object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ height: imageCrop.height, top: imageCrop.top }}
                  />
                </div>
              ) : (
                <Image
                  src={image}
                  alt={`${title} — Where We Ride`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(248deg, rgba(18,19,28,0) 55%, rgba(18,19,28,0.714) 80%)",
                }}
              />

              {isCurrent && (
                <span className="absolute right-5 top-4 rounded-full bg-[#2563eb] px-3 py-1 font-['Inter'] text-xs text-white">
                  Current
                </span>
              )}

              <div className="relative flex flex-col items-start gap-1 p-6">
                <p className="font-['Inter'] text-sm text-[#fbfcff]">Where We Ride</p>
                <p className="font-['Space_Grotesk'] text-2xl font-bold text-white">{title}</p>
              </div>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
