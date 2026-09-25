import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FinalCtaSection() {
  return (
    <section className="bg-gray-900 py-16 sm:py-20 text-white">
      <div className="mx-auto max-w-[1440px] px-6 text-center sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col items-center gap-3">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-gray-400">
            READY TO SEE YOUR ACTUAL OPTIONS?
          </span>

          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Compare ride options for your trip
          </h2>

          <p className="max-w-2xl font-sans text-base leading-relaxed text-slate-300">
            This page shows what&apos;s enabled for the market. Compare ride
            options shows what&apos;s actually available, timed and priced for your
            exact pickup and destination.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <Link
              href="/compare-ride-options"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-sans text-base font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              Compare ride options
            </Link>
            <Link
              href="/get-a-ride"
              className="inline-flex items-center justify-center rounded-full outline outline-1 outline-white/50 px-6 py-3.5 font-sans text-base font-bold text-white transition hover:bg-white/10"
            >
              Get a ride
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
