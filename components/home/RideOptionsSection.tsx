import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const RIDE_OPTIONS = [
  {
    name: "Standard",
    badge: "Usually available",
    description: "An everyday ride that fits up to 4 people.",
    meta: "4 seats",
    image: "/images/home/ride-standard.png",
  },
  {
    name: "Comfort",
    badge: "Usually available",
    description: "Newer vehicles with extra legroom.",
    meta: "4 seats",
    image: "/images/home/ride-comfort.png",
  },
  {
    name: "XL",
    badge: "Varies by area",
    description: "Extra room for groups or luggage, up to 6 people.",
    meta: "6 seats",
    image: "/images/home/ride-xl.png",
  },
  {
    name: "Premium",
    badge: "Varies by area",
    description: "A higher-end vehicle and a top-rated driver, where offered.",
    meta: "4 seats",
    image: "/images/home/ride-premium.png",
  },
  {
    name: "Accessible",
    badge: "On request",
    description: "A wheelchair-accessible vehicle, requested in advance where available.",
    meta: "Ramp / lift",
    image: "/images/home/ride-accessible.png",
  },
];

export function RideOptionsSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
            Ride options
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            Choose what fits your trip
          </h2>
          <p className="mt-4 max-w-2xl text-brand-navy/60">
            The ride types below reflect what&apos;s typically offered on Zoiko. What&apos;s
            actually available to you depends on your pickup location and will be confirmed once
            you enter a destination.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {RIDE_OPTIONS.map((ride, index) => (
            <ScrollReveal key={ride.name} delay={index * 0.08}>
              <div className="group h-full overflow-hidden rounded-2xl border border-brand-navy/10 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/10">
                <div className="relative h-32 w-full overflow-hidden bg-brand-navy/5">
                  <Image
                    src={ride.image}
                    alt={ride.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full bg-brand-blue/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-blue">
                    {ride.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-brand-navy">{ride.name}</h3>
                  <p className="mt-1 text-sm text-brand-navy/60">{ride.description}</p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-brand-navy/40">
                    {ride.meta}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
