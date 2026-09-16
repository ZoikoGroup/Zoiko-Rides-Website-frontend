import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CARDS = [
  {
    title: "For Riders",
    subtitle: "On-demand and scheduled rides",
    image: "/images/where-we-ride-launch-market/Scheduled Rides.png",
  },
  {
    title: "For Drivers",
    subtitle: "Drive your schedule, earn on your terms",
    image: "/images/where-we-ride-launch-market/Scheduled Rides (1).png",
  },
  {
    title: "For Fleet",
    subtitle: "Managed mobility for your business",
    image: "/images/where-we-ride-launch-market/Scheduled Rides (2).png",
  },
  {
    title: "Enterprise Travel",
    subtitle: "Scheduled rides for teams",
    image: "/images/where-we-ride-launch-market/Scheduled Rides (3).png",
  },
  {
    title: "Accessibility",
    subtitle: "Wheelchair-accessible vehicles",
    image: "/images/where-we-ride-launch-market/Scheduled Rides (4).png",
  },
  {
    title: "Scheduled Rides",
    subtitle: "Predictable trips, peace of mind",
    image: "/images/where-we-ride-launch-market/Scheduled Rides (5).png",
  },
];

export function WhatsAvailableAtLaunchSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">
            What&apos;s available at launch
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(({ title, subtitle, image }, index) => (
            <ScrollReveal key={title} delay={0.08 + index * 0.07}>
              <div className="group relative h-64 overflow-hidden rounded-2xl shadow-md">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-xl font-bold text-white">{title}</p>
                  <p className="mt-0.5 text-sm text-white/80">{subtitle}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
