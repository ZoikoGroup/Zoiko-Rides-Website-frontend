import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Image from "next/image";
const REQUIREMENTS = [
  {
    icon:"/images/zoiko-rides-vehicels/svg.svg",
    title: "Registration",
    description: "Current vehicle registration matching vehicle details",
    tag: "Required",
    tagVariant: "required",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (1).svg",
    title: "Insurance",
    description: "Active commercial or rideshare insurance coverage",
    tag: "Required",
    tagVariant: "required",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (2).svg",
    title: "Inspection",
    description: "Safety inspection or roadworthiness check",
    tag: "Market Specific",
    tagVariant: "market",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (3).svg",
    title: "Vehicle Condition",
    description: "Clean, safe, and roadworthy condition standards",
    tag: "Required",
    tagVariant: "required",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (4).svg",
    title: "Capacity & Capability",
    description: "Vehicle seat count and available features",
    tag: "Required",
    tagVariant: "required",
  },
  {
    icon:"/images/zoiko-rides-vehicels/svg (5).svg",
    title: "Ride Product Rules",
    description: "Vehicle eligibility for specific ride types",
    tag: "Conditional",
    tagVariant: "conditional",
  },
];

export function RequirementsGlanceSection() {
  return (
    <section id="vehicle-glance" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Vehicle requirements at a glance
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-brand-navy/60">
            Understand the major categories of vehicle requirements before starting your
            application.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REQUIREMENTS.map((item, index) => {
            const isRequired = item.tagVariant === "required";
            const isMarket = item.tagVariant === "market";

            return (
              <ScrollReveal
                key={item.title}
                delay={index * 0.07}
                className="flex flex-col items-center justify-between rounded-3xl border border-gray-100 bg-gray-50/70 p-7 text-center transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:bg-white hover:shadow-lg hover:shadow-brand-blue/5"
              >
                <div>
                  <img className="mb-4 mx-auto" src={item.icon} alt="image"/>
                  <h3 className="text-lg font-semibold text-brand-navy">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-brand-navy/60">{item.description}</p>
                </div>

                <div className="mt-6">
                  {isRequired && (
                    <span className="inline-block rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                      {item.tag}
                    </span>
                  )}
                  {isMarket && (
                    <span className="inline-block rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600">
                      {item.tag}
                    </span>
                  )}
                  {!isRequired && !isMarket && (
                    <span className="inline-block rounded-xl border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-navy/60">
                      {item.tag}
                    </span>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
