import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SAFETY_FEATURES = [
  {
    icon:"/images/zoiko-rides-vehicels/svg (6).svg",
    title: "Vehicle Safety Standards",
    description: "Every vehicle meets minimum safety and condition standards",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (7).svg",
    title: "Identity & Vehicle Verification",
    description: "Comprehensive verification ensures vehicle authenticity",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (8).svg",
    title: "Emergency Support",
    description: "24/7 support for roadside assistance and emergencies",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (9).svg",
    title: "Community Trust",
    description: "Riders and drivers share confidence in vehicle safety",
  },
];

export function VehicleSafetySection() {
  return (
    <section className="bg-brand-navy py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-2xl">
              <Image
                src="/images/zoiko-rides-vehicels/image 4.png"
                alt="Safety built into every vehicle journey"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Safety Features */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Safety Built Into Every Vehicle Journey
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {SAFETY_FEATURES.map((item) => (
                <div

                  key={item.title}
                  className="rounded-2xl border border-brand-blue/30 bg-gray-900 p-5 backdrop-blur-sm transition-colors hover:border-brand-blue/50 hover:bg-brand-blue/20"
                >
                  <img src={item.icon} className="mb-3"/>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/75">{item.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
