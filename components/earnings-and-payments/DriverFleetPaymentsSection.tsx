import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriverFleetPaymentsSection() {
  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Individual Driver vs Fleet Driver Payments
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-base text-brand-navy/60">
            Different pathways, both with transparent earnings.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Individual Driver Card */}
          <ScrollReveal
            delay={0.05}
            className="flex flex-col justify-between rounded-3xl border border-gray-200/80 bg-white p-8 sm:p-10 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5"
          >
            <div>
              <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">Individual Driver</h3>
              <p className="mt-4 text-sm leading-6 text-brand-navy/70">
                Direct driver onboarding. Your earnings follow your approved payout configuration and
                settlement model.
              </p>
              <p className="mt-4 text-sm leading-6 text-brand-navy/70">
                You maintain full control over when you work and how you manage your account and
                earnings.
              </p>
            </div>

            <div className="mt-8 border-t border-gray-100 pt-6">
              <Link
                href="/drive"
                className="inline-block w-full rounded-2xl bg-brand-blue py-3.5 text-center text-base font-bold font-sans text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all hover:bg-blue-600 hover:shadow-xl"
              >
                Start Driving
              </Link>
            </div>
          </ScrollReveal>

          {/* Fleet Driver Card */}
          <ScrollReveal
            delay={0.15}
            className="flex flex-col justify-between rounded-3xl border border-gray-200/80 bg-white p-8 sm:p-10 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5"
          >
            <div>
              <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">Fleet Driver</h3>
              <p className="mt-4 text-sm leading-6 text-brand-navy/70">
                Drive through a transport partner fleet. Your payor and payout model may differ
                depending on fleet participation agreement.
              </p>
              <p className="mt-4 text-sm leading-6 text-brand-navy/70">
                Fleet operators manage vehicle logistics while you focus on driving according to
                your schedule.
              </p>
            </div>

            <div className="mt-8 border-t border-gray-100 pt-6">
              <Link
                href="/fleets-and-transport-partners"
                className="inline-block w-full rounded-2xl border-2 border-brand-blue bg-white py-3.5 text-center text-base font-bold font-sans text-brand-blue transition-all hover:bg-slate-50"
              >
                Explore Fleet Partners
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
