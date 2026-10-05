import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PATHS = [
  {
    title: "I Own My Vehicle",
    description: "Use your personally owned car for the Zoiko platform",
    cta: "Start Driving →",
    href: "/drive-application",
  },
  {
    title: "Authorized or Leased Vehicle",
    description: "Use a vehicle you're authorized to drive or have leased",
    cta: "Learn More →",
    href: "/authorized-leased-vehicle",
  },
  {
    title: "Fleet-Provided Vehicle",
    description: "Drive a vehicle assigned through a fleet partnership",
    cta: "Explore Fleets →",
    href: "/fleets-and-transport-partners",
  },
  {
    title: "I Don't Have a Vehicle Yet",
    description: "Learn about vehicle acquisition and financing options",
    cta: "Explore Options →",
    href: "/vehicle-explore-options",
  },
];

export function VehiclePathSection() {
  return (
    <section className="bg-gray-50/90 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Choose the path that matches your vehicle situation
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PATHS.map((item, index) => (
            <ScrollReveal
              key={item.title}
              delay={index * 0.08}
              className="flex flex-col items-center justify-between rounded-[20px] border border-gray-200/80 bg-white p-7 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-lg hover:shadow-brand-blue/5"
            >
              <div>
                <h3 className="text-lg font-semibold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-brand-navy/60">{item.description}</p>
              </div>

              <div className="mt-8">
                <Link
                  href={item.href}
                  className="text-sm font-semibold text-brand-blue transition-colors hover:text-blue-700 hover:underline"
                >
                  {item.cta}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
