import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriveAndManageSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">
            Drive and manage
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {/* Drive with Zoiko */}
          <ScrollReveal delay={0.1}>
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-semibold text-brand-navy">
                Drive with Zoiko
              </h3>
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/images/where-we-ride-launch-market/Driver with car and phone.png"
                  alt="Driver with car and phone"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <Link
                href="/start-driving"
                className="inline-flex items-center justify-center rounded-lg bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
              >
                Drive Locally
              </Link>
            </div>
          </ScrollReveal>

          {/* Manage a fleet */}
          <ScrollReveal delay={0.18}>
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-semibold text-brand-navy">
                Manage a fleet
              </h3>
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/images/where-we-ride-launch-market/Fleet operators with vehicles.png"
                  alt="Fleet operators with vehicles"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <Link
                href="/fleet-operators"
                className="inline-flex items-center justify-center rounded-lg bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
              >
                Partner With Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
