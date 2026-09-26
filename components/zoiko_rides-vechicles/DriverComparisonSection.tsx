import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriverComparisonSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Individual Driver vs Fleet Driver
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-base text-brand-navy/60">
            Different paths for different vehicle situations.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Individual Driver Card */}
          <ScrollReveal
            delay={0.05}
            className="flex flex-col justify-between rounded-3xl border border-gray-200/80 bg-gray-50/70 p-8 sm:p-10 text-center transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5"
          >
            <div>
              <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">Individual Driver</h3>
              <p className="mt-4 text-sm leading-6 text-brand-navy/70">
                Submit your own eligible vehicle during onboarding. You own or control the vehicle
                and manage its maintenance.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/start-driving"
                className="inline-block w-full rounded-2xl bg-brand-blue py-4 text-center text-base font-bold text-white shadow-lg shadow-brand-blue/25 transition-all hover:bg-blue-600 hover:shadow-xl"
              >
                Start Driving
              </Link>
            </div>
          </ScrollReveal>

          {/* Fleet Driver Card */}
          <ScrollReveal
            delay={0.15}
            className="flex flex-col justify-between rounded-3xl border border-gray-200/80 bg-gray-50/70 p-8 sm:p-10 text-center transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5"
          >
            <div>
              <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">Fleet Driver</h3>
              <p className="mt-4 text-sm leading-6 text-brand-navy/70">
                Drive using an approved fleet-assigned vehicle where fleet partnerships are
                available in your market.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/fleets-and-transport-partners"
                className="inline-block w-full rounded-2xl border-2 border-brand-blue bg-white py-4 text-center text-base font-bold text-brand-blue transition-all hover:bg-slate-50"
              >
                Explore Fleet Partnerships
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
