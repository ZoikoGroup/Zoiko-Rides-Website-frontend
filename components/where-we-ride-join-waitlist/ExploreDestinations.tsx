import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DESTINATIONS = [
  {
    label: "Launch Market",
    href: "/where-we-ride/launch-market",
    image: "/where-we-ride-airports/grid-1.png",
    current: false,
  },
  {
    label: "Coverage Area",
    href: "/where-we-ride/coverage-area",
    image: "/where-we-ride-airports/grid-2.png",
    current: false,
  },
  {
    label: "Airports",
    href: "/where-we-ride/airports",
    image: "/where-we-ride-airports/grid-3.png",
    current: false,
  },
  {
    label: "Ride Locally",
    href: "/where-we-ride/ride-locally",
    image: "/where-we-ride-airports/grid-4.png",
    current: false,
  },
  {
    label: "Drive Locally",
    href: "/where-we-ride/drive-locally",
    image: "/where-we-ride-airports/grid-5.png",
    current: false,
  },
  {
    label: "Join Waitlist",
    href: "/where-we-ride/join-waitlist",
    image: "/where-we-ride-airports/grid-6.png",
    current: true,
  },
];

export function ExploreDestinations() {
  return (
    <section className="w-full bg-white px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[64px] text-gray-800 md:text-4xl">
            Explore other Where We Ride destinations
          </h2>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest, idx) => (
            <ScrollReveal key={dest.label} delay={idx * 0.1}>
              <Link
                href={dest.href}
                className={`group relative block h-64 overflow-hidden rounded-xl shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10),0px_1px_3px_0px_rgba(0,0,0,0.10)] ${
                  dest.current ? "border-2 border-brand-blue" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.image}
                  alt={dest.label}
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/70 to-zinc-900/0" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <p className="font-['Inter'] text-sm font-normal leading-5 text-slate-50">
                    Where We Ride
                  </p>
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold leading-8 text-white">
                    {dest.label}
                  </h3>
                </div>
                {dest.current && (
                  <div className="absolute right-4 top-4 rounded-full bg-[#4A5FD9] px-3 py-1">
                    <span className="font-['Inter'] text-xs font-normal leading-4 text-white">
                      Current
                    </span>
                  </div>
                )}
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
