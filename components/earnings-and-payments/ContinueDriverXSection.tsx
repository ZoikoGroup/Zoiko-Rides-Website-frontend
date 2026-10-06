import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ContinueDriverXSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col items-center">
          <h2 className="text-2xl font-bold font-heading text-brand-navy sm:text-3xl">
            Continue where you left off
          </h2>
          <p className="mt-4 max-w-2xl text-base font-normal font-sans leading-relaxed text-brand-navy/60">
            Sign in to DriverX to see your earnings, manage payouts, download statements, and connect
            with support—all in one place.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://www.driverxmobile.com/"
              className="rounded-2xl bg-brand-blue px-8 py-3.5 text-base font-bold font-heading text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl"
            >
              Continue in DriverX
            </Link>
            <Link
              href="/driver-resources-account"
              className="rounded-2xl border-2 border-brand-blue bg-white px-8 py-3.5 text-base font-bold font-heading text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Driver Sign In
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
