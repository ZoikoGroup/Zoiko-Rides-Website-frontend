import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionIntro } from "./shared";

const AUDIENCES = [
  {
    label: "For riders",
    description:
      "One place to define a trip, see eligible ride options and continue into the booking experience for a supported market.",
  },
  {
    label: "For drivers",
    description:
      "Access to ride demand through the approved driver experience, subject to local eligibility, product and contractual rules.",
  },
  {
    label: "For fleets",
    description:
      "A route to participate through approved integration or managed operating models, with quality, settlement and support controls.",
  },
  {
    label: "For cities & regulators",
    description:
      "A platform architecture designed to apply jurisdiction-specific rules, disclosures, eligibility and audit requirements.",
  },
  {
    label: "For businesses",
    description:
      "A governed route for employee and guest travel when the Business product is commercially approved and live.",
  },
  {
    label: "For airports",
    description:
      "A product area designed around reservation, capacity, pickup rules and operational coordination where airport service is approved.",
  },
];

export function WhoWeServeSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro
            eyebrow="Who the platform is for"
            heading="Riders, drivers, fleets and partners"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((audience) => (
              <div
                key={audience.label}
                className="h-full rounded-2xl border border-brand-navy/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-lg hover:shadow-brand-blue/10"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  {audience.label}
                </p>
                <p className="mt-2 text-sm text-brand-navy/60">{audience.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
