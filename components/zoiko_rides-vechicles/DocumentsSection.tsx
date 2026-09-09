import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DOCUMENTS = [
  {
    title: "Vehicle Registration",
    description: "Current registration showing vehicle owner and details",
  },
  {
    title: "Insurance Evidence",
    description: "Proof of active commercial or rideshare insurance coverage",
  },
  {
    title: "Inspection / Roadworthiness",
    description: "Safety inspection or roadworthiness certificate (market dependent)",
  },
  {
    title: "Additional Market Documents",
    description: "Any jurisdiction-specific documentation or permits",
  },
];

export function DocumentsSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-lg">
              <Image
                src="/images/zoiko-rides-vehicels/image (1).png"
                alt="Documents preparation for onboarding"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Checklist */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Documents you&apos;ll prepare during onboarding
            </h2>

            <div className="mt-8 space-y-4">
              {DOCUMENTS.map((doc) => (
                <div
                  key={doc.title}
                  className="flex items-start gap-4 rounded-2xl border-2 border-brand-blue/30 bg-gray-50/60 p-5 transition-colors hover:border-brand-blue hover:bg-white"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-white shadow-sm shadow-brand-blue/30">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-brand-navy">{doc.title}</h3>
                    <p className="mt-1 text-xs text-brand-navy/60">{doc.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-4">
              <p className="text-xs font-medium text-brand-blue">
                Documents are submitted during onboarding, not on this page.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
