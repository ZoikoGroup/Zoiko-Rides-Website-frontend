import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function WhereWeRideSection() {
  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold text-brand-navy sm:text-4xl">
            Where We Ride
          </h2>
        </ScrollReveal>

        <div className="mt-10 flex flex-col gap-4">

          {/* Row 1: Launch Market (wide) + Coverage Area (narrower) */}
          <ScrollReveal delay={0.06} className="grid grid-cols-5 gap-4">
            {/* Launch Market — 3/5 columns */}
            <Link href="/where-we-ride-launch-market" className="group col-span-3 block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-launch-market/Background (1).png"
                  alt="Launch Market"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/75 via-transparent to-transparent" />
                {/* Current badge */}
                <span className="absolute right-4 top-4 rounded-full bg-brand-blue px-3 py-1 text-xs font-medium text-white">
                  Current
                </span>
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white">Launch Market</p>
                </div>
              </div>
            </Link>

            {/* Coverage Area — 2/5 columns */}
            <Link href="/where-we-ride-coverage-area" className="group col-span-2 block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-launch-market/Background (2).png"
                  alt="Coverage Area"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/75 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white">Coverage Area</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 2: Airports + Ride Locally + Drive Locally (equal thirds) */}
          <ScrollReveal delay={0.12} className="grid grid-cols-3 gap-4">
            {[
              {
                title: "Airports",
                image: "/images/where-we-ride-launch-market/Background (3).png",
                href: "/airports-served",
              },
              {
                title: "Ride Locally",
                image: "/images/where-we-ride-launch-market/Background (4).png",
                href: "/get-a-ride",
              },
              {
                title: "Drive Locally",
                image: "/images/where-we-ride-launch-market/Background (5).png",
                href: "/where-we-ride-drive-locally",
              },
            ].map(({ title, image, href }) => (
              <Link key={title} href={href} className="group block">
                <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/75 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-sm text-white/70">Where We Ride</p>
                    <p className="mt-0.5 text-2xl font-bold text-white">{title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </ScrollReveal>

          {/* Row 3: Join Waitlist — single card, left-aligned at 1/3 width */}
          <ScrollReveal delay={0.18} className="grid grid-cols-3 gap-4">
            <Link href="/where-we-ride/join-waitlist" className="group block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-launch-market/Background (1).png"
                  alt="Join Waitlist"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/75 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white">Join Waitlist</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
