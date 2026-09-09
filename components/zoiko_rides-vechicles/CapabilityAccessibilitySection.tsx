import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CAPABILITIES = [
  {
    title: "Accessibility Equipment",
    description: "Wheelchair lifts, ramps, and specialized accessibility features",
  },
  {
    title: "Passenger Capacity",
    description: "Number of seats and seatbelt availability for each product",
  },
  {
    title: "Vehicle Capability Tags",
    description: "Special designations based on features (luxury, large, accessible)",
  },
  {
    title: "Specialized Ride Products",
    description: "Eligibility for premium, accessibility, or other specialized services",
  },
];

export function CapabilityAccessibilitySection() {
  return (
    <section className="bg-brand-navy py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-2xl">
              <Image
                src="/images/zoiko-rides-vehicels/image 2.png"
                alt="Vehicle capability and passenger interior"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Capabilities */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Capability &amp; Accessibility
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CAPABILITIES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-blue/30 bg-brand-blue/15 p-5 backdrop-blur-sm transition-colors hover:border-brand-blue/50 hover:bg-brand-blue/20"
                >
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/75">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-blue-400/30 bg-white p-4 backdrop-blur-sm">
              <p className="text-xs font-medium text-blue-400">
                Accessibility products only appear where supported by your selected market.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
